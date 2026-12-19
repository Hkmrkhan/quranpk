import { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";
import { FiMail, FiPhone, FiVideo } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROGRAMS, SITE_CONFIG, resolvePlanOptionValue } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Book Free Trial | Huzaifa's Online Quran Classes",
  description:
    "Contact Hafiz Huzaifa Khan directly on WhatsApp (+92 320 8196396) or email (hkmrkhan10@gmail.com) to book your free 20–30 minute online Quran trial class.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
};

interface ContactPageProps {
  searchParams: Promise<{ plan?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialCourse = params.plan
    ? resolvePlanOptionValue(params.plan)
    : PROGRAMS[1].optionValue;

  return (
    <div className="pt-28 pb-20 space-y-16">
      {/* Header */}
      <section className="bg-sage-900 text-cream-100 py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <ScrollReveal direction="down">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500/20 text-gold-400 border border-gold-500/30">
              Free Trial &amp; Support
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up">
            <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">
              Get In Touch With {SITE_CONFIG.teacherShortName}
            </h1>
            <p className="text-sage-200/90 text-base max-w-2xl mx-auto font-sans mt-2">
              Book your free 20–30 minute introductory lesson or ask any question directly on WhatsApp or email. No advance payment required.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Form & Contact Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="up">
              <ContactForm key={initialCourse} initialCourse={initialCourse} />
            </ScrollReveal>
          </div>

          {/* Direct Contact Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="bg-sage-900 text-cream-100 p-8 rounded-3xl shadow-xl border border-sage-800 space-y-6">
                <h2 className="font-serif font-bold text-2xl border-b border-sage-800 pb-4 text-cream-50">
                  Direct Contact Channels
                </h2>

                <div className="space-y-5 text-sm">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-3 -m-3 rounded-2xl hover:bg-sage-800/70 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-cream-50 group-hover:text-gold-400 transition-colors">
                        WhatsApp (Primary Contact)
                      </h3>
                      <p className="text-sm text-gold-300 font-mono mt-0.5">
                        {SITE_CONFIG.whatsappDisplay}
                      </p>
                      <p className="text-xs text-sage-200 mt-0.5">
                        Chat directly with {SITE_CONFIG.teacherShortName}
                      </p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.emailUrl}
                    className="flex items-start gap-4 p-3 -m-3 rounded-2xl hover:bg-sage-800/70 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FiMail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-cream-50 group-hover:text-gold-400 transition-colors">
                        Email
                      </h3>
                      <p className="text-sm text-gold-300 mt-0.5 break-all">
                        {SITE_CONFIG.email}
                      </p>
                      <p className="text-xs text-sage-200 mt-0.5">Replies within 24 hours</p>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.telUrl}
                    className="flex items-start gap-4 p-3 -m-3 rounded-2xl hover:bg-sage-800/70 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FiPhone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-cream-50 group-hover:text-gold-400 transition-colors">
                        Telephone
                      </h3>
                      <p className="text-sm text-gold-300 font-mono mt-0.5">
                        {SITE_CONFIG.whatsappDisplay}
                      </p>
                      <p className="text-xs text-sage-200 mt-0.5">Direct calls &amp; WhatsApp voice</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 pt-2 border-t border-sage-800">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FiVideo className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-cream-50">Free Trial Class</h3>
                      <p className="text-xs text-sage-200 mt-0.5">
                        Meet {SITE_CONFIG.teacherShortName} on a 20–30 minute video call via Zoom or Google Meet.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Quote Card */}
            <ScrollReveal direction="left" delay={0.3}>
              <div className="bg-cream-50 p-6 rounded-3xl border border-sage-300 shadow-xs text-center space-y-2">
                <p className="font-serif font-arabic text-xl font-bold text-sage-800">
                  خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
                </p>
                <p className="text-xs font-serif font-semibold text-sage-800 italic">
                  &ldquo;The best among you are those who learn the Quran and teach it.&rdquo; (Sahih al-Bukhari 5027)
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
