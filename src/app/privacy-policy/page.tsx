import { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
  description: `Learn how ${SITE_CONFIG.brandName} collects, uses, and protects your contact details, children's learning inquiries, and payment receipt uploads.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20 space-y-12">
      <section className="bg-sage-900 text-cream-50 py-14 text-center space-y-3">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-gold-500/20 text-gold-400 border border-gold-500/30">
          Legal &amp; Data Protection
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sage-200 text-sm sm:text-base max-w-2xl mx-auto">
          Last updated: December 20, 2026
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="bg-cream-50 rounded-3xl border border-sage-300 shadow-xs p-8 sm:p-10 space-y-6 text-sage-900 text-sm sm:text-base leading-relaxed font-medium">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">1. Who We Are</h2>
            <p>
              {SITE_CONFIG.brandName} is operated by {SITE_CONFIG.teacherName}, offering personalised 1-on-1 online Quran lessons. For privacy questions or data deletion requests, contact us at{" "}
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

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              2. Information We Collect
            </h2>
            <p>When you submit a free trial inquiry or payment confirmation form, we may collect:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Your full name (or parent/guardian name for younger students).</li>
              <li>Email address and WhatsApp / telephone number.</li>
              <li>Selected program, preferred days, time zone, and learning notes.</li>
              <li>
                Optional payment receipt screenshots uploaded by confirmed students to verify tuition transfers.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              3. How We Use Your Information
            </h2>
            <p>We use submitted details strictly to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Respond to inquiries and schedule your free 20–30 minute trial class.</li>
              <li>Send confirmation emails and coordinate ongoing 1-on-1 lesson times.</li>
              <li>Verify tuition transfers when you confirm a monthly plan.</li>
              <li>Share progress updates with students or parents/guardians.</li>
            </ul>
            <p>We never sell, rent, or trade your personal information to third parties.</p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              4. Children&rsquo;s Privacy &amp; Parental Consent
            </h2>
            <p>
              For students under 18 years of age, inquiries, scheduling, and tuition payments must be submitted by a parent or legal guardian. We encourage parents to attend the free trial class and supervise younger children during online video sessions.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              5. Payment Receipt Handling &amp; Retention
            </h2>
            <p>
              Payment receipt uploads are limited to PNG, JPG, WebP, or PDF files up to 4 MB. Receipts are transmitted via email solely for verifying your tuition transfer, are never published publicly, and are deleted upon request or once no longer needed for basic bookkeeping.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-sage-900">
              6. Your Rights &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or deletion of your contact details or receipt files at any time by emailing{" "}
              <a href={SITE_CONFIG.emailUrl} className="underline font-bold text-sage-800">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-sage-200 flex flex-wrap gap-4 text-sm font-bold">
            <Link href="/terms-of-service" className="text-sage-800 underline hover:text-sage-900">
              View Terms of Service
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
