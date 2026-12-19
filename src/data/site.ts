export const SITE_CONFIG = {
  brandName: "Huzaifa's Online Quran Classes",
  shortBrand: "HUZAIFA'S",
  brandTagline: "ONLINE QURAN CLASSES",
  teacherName: "Hafiz Huzaifa Khan",
  teacherShortName: "Hafiz Huzaifa",
  url: "https://quranpk.vercel.app",
  email: "hkmrkhan10@gmail.com",
  emailUrl: "mailto:hkmrkhan10@gmail.com",
  whatsappNumber: "+923208196396",
  whatsappDigits: "923208196396",
  whatsappDisplay: "+92 320 8196396",
  telUrl: "tel:+923208196396",
  whatsappMessage: "Assalamu Alaikum, I am interested in online Quran classes with Hafiz Huzaifa.",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappDigits}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  // Placeholder paths — replace with your actual media files in /public when ready
  teacherMedia: {
    photoUrl: "", // e.g. "/teacher-huzaifa.jpg"
    introVideoUrl: "", // e.g. "/videos/huzaifa-intro.mp4" or YouTube embed URL
    certificateUrl: "", // e.g. "/certificates/hifz-certificate-redacted.jpg"
    recitationSampleUrl: "", // e.g. "/audio/huzaifa-recitation.mp3"
    tajweedDemoUrl: "", // e.g. "/videos/tajweed-demo.mp4"
  },
  bankDetails: {
    receiverName: "Huzaifa Khan",
    bankName: "Meezan Bank",
    accountNumber: "03260113711856",
    iban: "PK40MEZN0003260113711856",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = customMessage || SITE_CONFIG.whatsappMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export interface ProgramItem {
  id: string;
  planKey: "starter" | "standard" | "hifz";
  title: string;
  optionValue: string;
  arabicTitle: string;
  category: string;
  description: string;
  level: string;
  duration: string;
  schedule: string;
  classesPerMonth: number;
  priceUSD: number;
  featured: boolean;
}

// Single source of truth for Programs & Pricing — consistent across every page, card, table, and form
export const PROGRAMS: ProgramItem[] = [
  {
    id: "norani-qaida-kids",
    planKey: "starter",
    title: "Noorani Qaida & Basic Quran",
    optionValue: "Starter — Noorani Qaida & Basic Quran ($25/mo)",
    arabicTitle: "القاعدة النورانية",
    category: "Beginners & Kids",
    description:
      "Patient 1-on-1 foundation covering Arabic letter recognition, correct pronunciation, short vowels, and essential Quran reading basics.",
    level: "Beginner",
    duration: "30 Min / Class",
    schedule: "2 Days / Week (8/mo)",
    classesPerMonth: 8,
    priceUSD: 25,
    featured: false,
  },
  {
    id: "tajweed-basics",
    planKey: "standard",
    title: "Quran Reading & Tajweed Rules",
    optionValue: "Standard — Quran Reading & Tajweed ($40/mo)",
    arabicTitle: "تلاوة القرآن وأحكام التجويد",
    category: "Tajweed & Reading",
    description:
      "Build confident, accurate Quran recitation with practical Tajweed rules, Makharij guidance, and step-by-step correction in English or Urdu.",
    level: "All Levels",
    duration: "30 Min / Class",
    schedule: "3 Days / Week (12/mo)",
    classesPerMonth: 12,
    priceUSD: 40,
    featured: true,
  },
  {
    id: "hifz-program",
    planKey: "hifz",
    title: "Hifz & Revision Program",
    optionValue: "Hifz — Memorisation & Revision ($75/mo)",
    arabicTitle: "حفظ القرآن الكريم",
    category: "Memorisation",
    description:
      "Structured memorisation and revision plan following daily new lesson (Sabaq), recent revision (Sabqi), and old revision (Manzil).",
    level: "Intermediate",
    duration: "45 Min / Class",
    schedule: "5 Days / Week (20/mo)",
    classesPerMonth: 20,
    priceUSD: 75,
    featured: false,
  },
];

export const PRICING_PLANS = [
  {
    id: "starter",
    optionValue: "Starter — Noorani Qaida & Basic Quran ($25/mo)",
    name: "Starter Plan",
    priceUSD: 25,
    billingPeriod: "month",
    description: "Ideal for children and beginners starting Noorani Qaida and basic Quran reading.",
    features: [
      "2 Classes per Week (8 classes/mo)",
      "30-Minute 1-on-1 Live Lessons",
      "Noorani Qaida & Basic Pronunciation",
      "Taught in English or Urdu",
      "Flexible Rescheduling Notice",
      "Monthly Progress Updates",
    ],
    ctaText: "Book Free Trial — Starter ($25)",
  },
  {
    id: "standard",
    optionValue: "Standard — Quran Reading & Tajweed ($40/mo)",
    name: "Standard Plan",
    priceUSD: 40,
    billingPeriod: "month",
    description: "Recommended for steady Quran reading fluency and practical Tajweed improvement.",
    features: [
      "3 Classes per Week (12 classes/mo)",
      "30-Minute 1-on-1 Live Lessons",
      "Reading Assessment & Tajweed Rules",
      "Taught Directly by Hafiz Huzaifa",
      "Free Printable Study PDFs",
      "WhatsApp Updates for Parents",
    ],
    popular: true,
    ctaText: "Book Free Trial — Standard ($40)",
  },
  {
    id: "hifz",
    optionValue: "Hifz — Memorisation & Revision ($75/mo)",
    name: "Hifz & Revision",
    priceUSD: 75,
    billingPeriod: "month",
    description: "Dedicated weekday memorisation and structured Sabaq, Sabqi, and Manzil revision.",
    features: [
      "5 Classes per Week (20 classes/mo)",
      "45-Minute 1-on-1 Live Lessons",
      "Daily Sabaq, Sabqi & Manzil Plan",
      "Taught Directly by Hafiz Huzaifa",
      "Printable 30-Day Hifz Logbook",
      "Direct WhatsApp Schedule Coordination",
    ],
    ctaText: "Book Free Trial — Hifz ($75)",
  },
];

export const COMPARISON_MATRIX = [
  { feature: "Monthly Tuition Fee", starter: "$25 / mo", standard: "$40 / mo", hifz: "$75 / mo" },
  { feature: "Classes per Week", starter: "2 Days / Week", standard: "3 Days / Week", hifz: "5 Days / Week" },
  { feature: "Classes per Month", starter: "8 Classes", standard: "12 Classes", hifz: "20 Classes" },
  { feature: "Session Duration", starter: "30 Minutes", standard: "30 Minutes", hifz: "45 Minutes" },
  { feature: "Total Hours / Month", starter: "4 Hours", standard: "6 Hours", hifz: "15 Hours" },
  { feature: "Noorani Qaida & Reading", starter: true, standard: true, hifz: true },
  { feature: "Languages", starter: "English & Urdu", standard: "English & Urdu", hifz: "English & Urdu" },
  { feature: "1-on-1 with Hafiz Huzaifa", starter: true, standard: true, hifz: true },
  { feature: "Free Study Worksheets (PDF)", starter: true, standard: true, hifz: true },
  { feature: "Free 20–30 Min Trial First", starter: true, standard: true, hifz: true },
];

export function resolvePlanOptionValue(planParam?: string | null): string {
  if (!planParam) return PROGRAMS[0].optionValue;
  const normalized = planParam.toLowerCase();
  const match = PROGRAMS.find(
    (p) =>
      p.planKey === normalized ||
      p.id.toLowerCase() === normalized ||
      p.optionValue.toLowerCase() === normalized ||
      normalized.includes(p.planKey)
  );
  return match ? match.optionValue : PROGRAMS[0].optionValue;
}
