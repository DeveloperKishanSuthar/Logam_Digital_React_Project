export type FormData = {
  name: string;
  mobile: string;
  email: string;
  qualification: string;
  status: string;
  source: string;
  message: string;
  // UTM parameters
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  // Spam protection
  honeypot?: string;
  startTime: number;
};

export type FormStep = 1 | 2 | 3;

export const STATUS_OPTIONS = [
  'Student',
  'Working Professional',
  'Job Seeker',
  'Entreprener',
  'Other',
];

export const SOURCE_OPTIONS = [
  'Instagram',
  'Facebook',
  'LinkedIn',
  'Google Search',
  'Word of Mouth',
  'Friend Referral',
  'Other',
];
