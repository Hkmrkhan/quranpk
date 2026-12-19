import { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import PricingCard from "@/components/PricingCard";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { FiCheck, FiX, FiShield, FiArrowRight } from "react-icons/fi";
import { PRICING_PLANS, COMPARISON_MATRIX, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing Plans ($25, $40, $75/mo) | Huzaifa's Online Quran Classes",
  description:
    "Transparent monthly tuition for personalised 1-on-1 online Quran lessons with Hafiz Huzaifa Khan: Starter ($25/mo), Standard Tajweed ($40/mo), and Hifz & Revision ($75/mo).",
  alternates: {
    canonical: `${SITE_CONFIG.url}/pricing`,
  },
};

export default function PricingPage() {
  return (
    <div className="pt-28 pb-20 space-y-16">
      {/* Header */}
      <section className="bg-sage-900 text-cream-100 py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <ScrollReveal direction="down">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500/20 text-gold-400 border border-gold-500/30">
              Simple &amp; Transparent
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up">
            <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">
              Monthly Tuition Plans ($25, $40, $75)
            </h1>
            <p className="text-sage-200/90 text-base max-w-2xl mx-auto font-sans mt-2">
              Try a free 20–30 minute introductory lesson first. No advance payment required, no contracts, and consistent lesson durations across every plan.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <ScrollReveal key={plan.id} direction="up" delay={idx * 0.15}>
              <PricingCard plan={plan} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Guarantee Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="up">
          <div className="bg-cream-50 p-8 rounded-3xl border border-gold-400/60 shadow-md flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 rounded-full bg-gold-400/20 text-gold-600 border border-gold-400/40 flex items-center justify-center text-3xl flex-shrink-0">
              <FiShield />
            </div>
            <div className="space-y-1">
              <h2 className="font-serif font-bold text-xl text-sage-900">
                Free Trial First &amp; 7-Day Refund Guarantee
              </h2>
              <p className="text-sage-800 text-sm leading-relaxed font-medium">
                New students always start with a free introductory lesson before paying tuition. If within your first 7 days of a paid plan you decide not to continue, you may request a full refund — see our{" "}
                <Link href="/terms-of-service" className="underline font-bold text-sage-900">
                  Terms of Service
                </Link>
                .
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Detailed Comparison"
          title="Plan Features Matrix"
          subtitle="Compare exact weekly schedules, monthly hours, and session durations side-by-side."
        />

        <ScrollReveal direction="up">
          <div className="bg-cream-50 rounded-3xl border border-sage-300 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-sage-900 text-cream-50 font-serif border-b border-sage-800">
                    <th className="p-5 font-bold text-base">Plan Feature</th>
                    <th className="p-5 text-center font-bold">Starter ($25/mo)</th>
                    <th className="p-5 text-center font-bold text-gold-400">Standard ($40/mo)</th>
                    <th className="p-5 text-center font-bold">Hifz ($75/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-200/60 text-sage-900">
                  {COMPARISON_MATRIX.map((row, idx) => (
                    <tr
                      key={idx}
                      className={idx % 2 === 0 ? "bg-cream-50" : "bg-cream-100/60"}
                    >
                      <td className="p-5 font-semibold">{row.feature}</td>
                      <td className="p-5 text-center font-semibold text-sage-900">
                        {typeof row.starter === "boolean" ? (
                          row.starter ? (
                            <FiCheck className="mx-auto text-sage-700 w-5 h-5" />
                          ) : (
                            <FiX className="mx-auto text-sage-400 w-4 h-4" />
                          )
                        ) : (
                          <span className="text-xs font-semibold">{row.starter}</span>
                        )}
                      </td>
                      <td className="p-5 text-center font-semibold text-sage-900 bg-gold-400/5">
                        {typeof row.standard === "boolean" ? (
                          row.standard ? (
                            <FiCheck className="mx-auto text-gold-600 w-5 h-5" />
                          ) : (
                            <FiX className="mx-auto text-sage-400 w-4 h-4" />
                          )
                        ) : (
                          <span className="text-xs font-bold text-sage-900">{row.standard}</span>
                        )}
                      </td>
                      <td className="p-5 text-center font-semibold text-sage-900">
                        {typeof row.hifz === "boolean" ? (
                          row.hifz ? (
                            <FiCheck className="mx-auto text-sage-700 w-5 h-5" />
                          ) : (
                            <FiX className="mx-auto text-sage-400 w-4 h-4" />
                          )
                        ) : (
                          <span className="text-xs font-semibold">{row.hifz}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-sage-900 text-cream-50 p-10 rounded-3xl space-y-4 shadow-xl border border-sage-800">
          <h2 className="font-serif font-bold text-2xl">Start With a Free Trial Lesson</h2>
          <p className="text-sage-200/90 text-sm max-w-lg mx-auto">
            Meet {SITE_CONFIG.teacherName} for a complimentary 20–30 minute class before selecting your monthly plan.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gold-400 text-sage-900 font-bold text-sm hover:bg-gold-300 transition-colors shadow-md"
            >
              <span>Book Your Free Trial Class</span>
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
