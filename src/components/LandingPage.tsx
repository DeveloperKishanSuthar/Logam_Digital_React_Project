import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Target, Users, Zap, Shield, Globe, Award, TrendingUp, ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const LeadForm = lazy(() => import('./LeadForm').then(m => ({ default: m.LeadForm })));

const courses = [
  {
    title: 'Digital Marketing Mastery',
    desc: 'Master SEO, SEM, and Social Media strategies to dominate the digital landscape.',
    icon: Zap,
    color: 'text-orange-500',
  },
  {
    title: 'Data Science & Analytics',
    desc: 'Transform raw data into actionable insights with Python, SQL, and PowerBI.',
    icon: TrendingUp,
    color: 'text-blue-500',
  },
  {
    title: 'UI/UX Design Essentials',
    desc: 'Craft beautiful, user-centric experiences for web and mobile platforms.',
    icon: Target,
    color: 'text-purple-500',
  },
];

const benefits = [
  {
    title: 'Industry Experts',
    desc: 'Learn directly from professionals who are leaders in their fields.',
    icon: Award,
  },
  {
    title: 'Practical Learning',
    desc: 'Hands-on projects that build a portfolio you can be proud of.',
    icon: BookOpen,
  },
  {
    title: 'Global Community',
    desc: 'Connect with a vast network of alumni and industry mentors.',
    icon: Globe,
  },
  {
    title: 'Career Support',
    desc: 'Dedicated placement assistance and interview preparation.',
    icon: Users,
  },
];

export default function LandingPage() {
  return (
    <div className="bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-bottom border-white/5">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-xl">L</div>
            <span className="text-xl font-bold tracking-tight">LOGAM DIGITAL</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#courses" className="hover:text-white transition-colors">Courses</a>
            <a href="#why-us" className="hover:text-white transition-colors">Why Us</a>
            <a href="#enquire" className="px-5 py-2.5 bg-white text-black rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105">Enquire Now</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-screen flex flex-col justify-center">
        <div className="absolute inset-0 z-0 text-center flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop" 
              alt="Hero Background" 
              className="w-full h-full object-cover opacity-20 grayscale"
              loading="eager"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="md:max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold track-widest uppercase mb-6 text-orange-500">
              <Zap className="w-3 h-3 fill-current" />
              Empowering Future Leaders
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              CRAFT YOUR <br />
              <span className="text-orange-500 italic">DIGITAL FUTURE</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Elevate your career with industry-leading courses designed to bridge the gap between education and real-world impact.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#enquire" className="px-8 py-4 bg-orange-500 text-white rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all flex items-center gap-2">
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#courses" className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Explore Courses
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Course Highlights */}
      <section id="courses" className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-orange-500 font-mono text-sm tracking-[0.2em] uppercase">Featured Programs</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">Master In-Demand Skills</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-orange-500/50 hover:bg-white/[0.08] transition-all cursor-default"
              >
                <div className={cn("w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-6", item.color)}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-orange-500">Learn More</span>
                  <ArrowRight className="w-4 h-4 text-orange-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Logam Digital */}
      <section id="why-us" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-orange-500 font-mono text-sm tracking-[0.2em] uppercase">Built for Excellence</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-8">Why Choose Logam Digital?</h2>
              <p className="text-lg text-gray-400 mb-12 leading-relaxed">
                We don't just teach courses; we build careers. Our methodology focuses on the "First Principles" of digital growth, ensuring you have the mental models to adapt to any technological shift.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {benefits.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-orange-500 to-purple-600 rounded-3xl opacity-20 blur-3xl absolute inset-0 -rotate-6" />
              <div className="relative bg-white/5 rounded-3xl border border-white/10 p-4 aspect-square">
                 <div className="w-full h-full bg-gray-900 rounded-2xl overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" 
                      alt="Student Collaboration" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute bottom-6 left-6 right-6 p-6 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                      <p className="italic text-lg text-white font-serif">"The practical approach at Logam changed how I view the digital economy. It's not a course, it's a transformation."</p>
                      <p className="mt-4 text-xs font-bold uppercase tracking-widest text-orange-500">— Sarah Chen, UI/UX Alumnus</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section id="enquire" className="py-32 px-6 relative bg-white/[0.02]">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="text-center mb-16 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Take the First Step</h2>
            <p className="text-lg text-gray-400">Fill out the form below and our career counselor will reach out to you within 24 hours.</p>
          </div>
          <Suspense fallback={<div className="flex items-center justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-orange-500" /></div>}>
            <LeadForm />
          </Suspense>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-xl">L</div>
            <span className="text-xl font-bold tracking-tight">LOGAM DIGITAL</span>
          </div>
          <p className="text-gray-500 text-sm max-w-sm mx-auto mb-10">
            Crafting the next generation of digital professionals through immersive learning and industry-grade projects.
          </p>
          <div className="flex justify-center gap-8 text-sm font-medium text-gray-400 mb-20">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>
          <div className="text-xs text-gray-600 tracking-widest uppercase">
            © 2026 Logam Digital. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
