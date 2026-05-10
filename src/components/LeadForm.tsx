import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ChevronRight, ChevronLeft, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { FormData, FormStep, STATUS_OPTIONS, SOURCE_OPTIONS } from '@/src/types';

const step1Schema = z.object({
  name: z.string().min(2, 'Name is required'),
  mobile: z.string().regex(/^[0-9]{10}$/, 'Mobile must be 10 digits'),
  email: z.string().email('Invalid email address'),
});

const step2Schema = z.object({
  qualification: z.string().min(2, 'Qualification is required'),
  status: z.string().min(1, 'Status is required'),
});

const step3Schema = z.object({
  source: z.string().min(1, 'Source is required'),
  message: z.string().min(5, 'Message must be at least 5 characters'),
});

const formSchema = step1Schema.merge(step2Schema).merge(step3Schema).extend({
  honeypot: z.string().optional(),
  startTime: z.number(),
});

export function LeadForm() {
  const [step, setStep] = useState<FormStep>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startTime: Date.now(),
      status: '',
      source: '',
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    // Capture UTM parameters
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(
      (key) => {
        const val = params.get(key);
        if (val) utm[key] = val;
      }
    );
    setUtmParams(utm);
  }, []);

  const nextStep = async () => {
    const fieldsByStep: Record<number, (keyof FormData)[]> = {
      1: ['name', 'mobile', 'email'],
      2: ['qualification', 'status'],
    };
    
    // Validate only current step fields
    const isValid = await trigger(fieldsByStep[step]);
    if (isValid) {
      setStep((s) => (s + 1) as FormStep);
      setError(null);
    }
  };

  const prevStep = () => {
    setStep((s) => (s - 1) as FormStep);
  };

  const onSubmit = async (data: FormData) => {
    // Spam checks
    const timeTaken = (Date.now() - data.startTime) / 1000;
    if (data.honeypot || timeTaken < 3) {
      console.warn('Spam detected');
      setIsSuccess(true); 
      return;
    }

    // Cooldown check
    const lastSubmit = localStorage.getItem('last_submit_time');
    if (lastSubmit && Number(lastSubmit) > Date.now() - 10 * 60 * 1000) {
      setError('Anti-spam: Please wait 10 minutes before submitting again.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const scriptUrl = (import.meta as any).env.VITE_GOOGLE_APPS_SCRIPT_URL;
      
      if (!scriptUrl || scriptUrl.includes('...')) {
        throw new Error('Backend URL is not configured. Please see the instructions in GOOGLE_APPS_SCRIPT.js');
      }

      const payload = {
        ...data,
        ...utmParams,
        timestamp: new Date().toLocaleString(),
      };

      // Using URLSearchParams forces a simple POST request (no preflight)
      // which is much more reliable with Google Apps Script
      const formData = new URLSearchParams();
      Object.entries(payload).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      });

      // Small delay for UX
      await new Promise(r => setTimeout(r, 800));
      
      setSubmittedName(data.name);
      setIsSuccess(true);
      localStorage.setItem('last_submit_time', Date.now().toString());
    } catch (err: any) {
      setError(err.message || 'Failed to submit. Please check your connection or try again later.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20"
      >
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="text-white w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Thank You, {submittedName}!</h3>
        <p className="text-gray-300">
          Your enquiry has been received. Our team will get back to you at your provided email shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
      {/* Progress Bar */}
      <div className="mb-8 relative">
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-orange-500"
            initial={{ width: '33.33%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          {[1, 2, 3].map((s) => (
            <span 
              key={s} 
              className={cn(
                "text-xs font-medium uppercase tracking-widest transition-colors duration-300",
                step >= s ? "text-orange-500" : "text-gray-500"
              )}
            >
              Step {s}
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Honeypot field (hidden) */}
        <input {...register('honeypot')} type="text" className="hidden" />

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold">Personal Details</h2>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">Full Name</label>
                <input
                  {...register('name')}
                  placeholder="John Doe"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all",
                    errors.name && "border-red-500/50"
                  )}
                />
                {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">Mobile Number</label>
                <input
                  {...register('mobile')}
                  placeholder="10 digit number"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all",
                    errors.mobile && "border-red-500/50"
                  )}
                />
                {errors.mobile && <p className="text-xs text-red-400">{errors.mobile.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">Email Address</label>
                <input
                  {...register('email')}
                  placeholder="john@example.com"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all",
                    errors.email && "border-red-500/50"
                  )}
                />
                {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold">Background</h2>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">Current Qualification</label>
                <input
                  {...register('qualification')}
                  placeholder="e.g. B.Tech Graduate"
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all",
                    errors.qualification && "border-red-500/50"
                  )}
                />
                {errors.qualification && <p className="text-xs text-red-400">{errors.qualification.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">Current Status</label>
                <select
                  {...register('status')}
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all appearance-none",
                    errors.status && "border-red-500/50"
                  )}
                >
                  <option value="" disabled className="bg-gray-900">Select Status</option>
                  {STATUS_OPTIONS.map(opt => (
                    <option key={opt} value={opt} className="bg-gray-900">{opt}</option>
                  ))}
                </select>
                {errors.status && <p className="text-xs text-red-400">{errors.status.message}</p>}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold">Source & Message</h2>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">How did you hear about us?</label>
                <select
                  {...register('source')}
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all appearance-none",
                    errors.source && "border-red-500/50"
                  )}
                >
                  <option value="" disabled className="bg-gray-900">Select Source</option>
                  {SOURCE_OPTIONS.map(opt => (
                    <option key={opt} value={opt} className="bg-gray-900">{opt}</option>
                  ))}
                </select>
                {errors.source && <p className="text-xs text-red-400">{errors.source.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-400">Your Message</label>
                <textarea
                  {...register('message')}
                  placeholder="Share any specific requirements..."
                  rows={4}
                  className={cn(
                    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all",
                    errors.message && "border-red-500/50"
                  )}
                />
                {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="flex gap-4 pt-4">
          {step > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          
          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold transition-all"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Enquiry'
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
