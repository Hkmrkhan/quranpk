import { Metadata } from "next";
import CourseCard from "@/components/CourseCard";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import { PROGRAMS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Online Quran Programs | Noorani Qaida, Tajweed & Hifz | Hafiz Huzaifa",
  description:
    "Explore 1-on-1 online Quran programs taught by Hafiz Huzaifa Khan in English and Urdu: Noorani Qaida ($25/mo), Quran Reading & Tajweed ($40/mo), and Hifz & Revision ($75/mo).",
  alternates: {
    canonical: `${SITE_CONFIG.url}/courses`,
  },
};

export default function CoursesPage() {
  return (
    <div className="pt-28 pb-20 space-y-16">
      {/* Page Header */}
      <section className="bg-sage-900 text-cream-100 py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <ScrollReveal direction="down">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold-500/20 text-gold-400 border border-gold-500/30">
              Personalised Curriculum
            </span>
          </ScrollReveal>
          <ScrollReveal direction="up">
            <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight">
              1-on-1 Online Quran Programs
            </h1>
            <p className="text-sage-200/90 text-base max-w-2xl mx-auto font-sans mt-2">
              Structured individual lessons taught directly by {SITE_CONFIG.teacherName} in English and Urdu, with clear weekly frequencies and exact class durations.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROGRAMS.map((course, idx) => (
            <ScrollReveal key={course.id} direction="up" delay={idx * 0.1}>
              <CourseCard course={course} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-sage-100/70 border border-sage-200 rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <h2 className="font-serif font-bold text-2xl text-sage-900">
            Not sure which program fits best?
          </h2>
          <p className="text-sage-800 text-sm sm:text-base max-w-xl mx-auto font-medium">
            Book a free 20–30 minute introductory lesson with {SITE_CONFIG.teacherShortName}. We will gently assess your reading level and suggest the best starting point.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-block px-7 py-3 rounded-full bg-sage-700 text-cream-50 font-bold text-sm hover:bg-sage-800 transition-colors shadow-md"
            >
              Book Free Trial Class
            </Link>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-7 py-3 rounded-full bg-cream-50 text-sage-900 border border-sage-300 font-bold text-sm hover:bg-sage-50 transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
