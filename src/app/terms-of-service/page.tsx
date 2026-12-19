import { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `Terms of Service & Refund Policy | ${SITE_CONFIG.brandName}`,
  description: `Review the terms of service, free trial process, monthly tuition plans, rescheduling, and 7-day refund policy for ${SITE_CONFIG.brandName}.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms-of-service`,
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="pt-28 pb-20 space-y-12">
      <section className="bg-sage-900 text-cream-50 py-14 text-center space-y-3">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-gold-500/20 text-gold-400 border border-gold-500/30">
          Policies &amp; Expectations
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">
          Terms of Service
        </h1>
        <p className="text-sage-200 text-sm sm:text-base max-w-2xl mx-auto">
          Last updated: December 20, 2026
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-cream-50 rounded-3xl border border-sage-300 shadow-xs p-8 sm:p-10 space-y-6 text-sage-900 text-sm sm:text-base leading-relaxed font-medium">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">1. Educational Services</h2>
            <p>
              {SITE_CONFIG.brandName} provides live, 1-on-1 online Quran reading, Noorani Qaida, Tajweed, and Hifz revision lessons taught by {SITE_CONFIG.teacherName} in English and Urdu. Classes are educational and spiritual in nature; formal institutional degrees or Ijazah/Sanad certificates are not claimed or issued as part of these plans.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              2. Free Trial Class
            </h2>
            <p>
              Every new student is eligible for one complimentary 20–30 minute introductory lesson before making any payment. There is no obligation to enroll in a paid plan after the trial.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              3. Monthly Tuition Plans
            </h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Starter Plan — $25/month:</strong> 2 classes per week (8 classes/month), 30 minutes per class.
              </li>
              <li>
                <strong>Standard Plan — $40/month:</strong> 3 classes per week (12 classes/month), 30 minutes per class.
              </li>
              <li>
                <strong>Hifz &amp; Revision Plan — $75/month:</strong> 5 classes per week (20 classes/month), 45 minutes per class.
              </li>
            </ul>
            <p>
              Tuition is billed monthly after your trial and schedule are confirmed. Payment instructions (including Meezan Bank transfer details) are shared with confirmed students.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              4. Scheduling, Attendance &amp; Rescheduling
            </h2>
            <p>
              Class times are agreed upon individually across time zones. If you need to reschedule a lesson, please notify {SITE_CONFIG.teacherShortName} on WhatsApp or email at least a few hours in advance whenever possible so a make-up slot can be arranged. If the teacher needs to reschedule, a make-up class will always be provided.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              5. Refund &amp; Cancellation Policy
            </h2>
            <p>
              You may pause or cancel before your next monthly billing cycle with no long-term contract or cancellation fee. For first-time paid enrollments, if you are not satisfied within the first 7 days, you may contact us to request a full refund of that month&rsquo;s tuition.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              6. Safeguarding &amp; Respectful Conduct
            </h2>
            <p>
              We aim to maintain a calm, respectful, and safe learning environment. For students under 18, parents or guardians are responsible for providing consent, overseeing class participation, and communicating schedule or learning concerns directly with {SITE_CONFIG.teacherShortName}.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">7. Contact</h2>
            <p>
              Questions about these terms may be sent to{" "}
              <a href={SITE_CONFIG.emailUrl} className="underline font-bold text-sage-800">
                {SITE_CONFIG.email}
              </a>{" "}
              or via WhatsApp at{" "}
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-bold text-sage-800"
              >
                {SITE_CONFIG.whatsappDisplay}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-sage-200 flex flex-wrap gap-4 text-sm font-bold">
            <Link href="/privacy-policy" className="text-sage-800 underline hover:text-sage-900">
              View Privacy Policy
            </Link>
            <Link href="/contact" className="text-sage-800 underline hover:text-sage-900">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
