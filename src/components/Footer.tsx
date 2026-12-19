import Link from "next/link";
import Image from "next/image";
import { FiMail, FiPhone, FiClock, FiCheckCircle } from "react-icons/fi";
import { FaQuran, FaWhatsapp } from "react-icons/fa";
import { PROGRAMS, SITE_CONFIG } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-sage-900 text-cream-50 relative overflow-hidden pt-16 pb-10 border-t border-sage-800">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-sage-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-gold-400 flex-shrink-0 bg-sage-950 p-0.5 shadow-md">
                <Image
                  src="/logo.png"
                  alt="Huzaifa's Online Quran Classes Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-serif font-extrabold text-xl tracking-tight text-cream-50">
                  {SITE_CONFIG.shortBrand}
                </span>
                <p className="text-[10px] tracking-widest uppercase text-gold-400 font-extrabold">
                  {SITE_CONFIG.brandTagline}
                </p>
              </div>
            </Link>
            <p className="text-cream-100 text-sm leading-relaxed max-w-sm font-medium">
              Personalised 1-on-1 online Quran reading, Noorani Qaida, Tajweed, and Hifz revision lessons taught by {SITE_CONFIG.teacherName} in English and Urdu.
            </p>
            <div className="pt-2 flex items-center gap-2 text-gold-400 text-sm font-serif italic font-bold">
              <FaQuran className="text-gold-400 flex-shrink-0" />
              <span>&ldquo;Read! In the Name of your Lord Who created&rdquo; (Quran 96:1)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-cream-50 font-bold text-lg mb-4 border-b border-gold-500/30 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-cream-100">
              <li>
                <Link href="/courses" className="hover:text-gold-400 transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-gold-400 transition-colors">
                  Pricing ($25 – $75)
                </Link>
              </li>
              <li>
                <Link href="/surah" className="hover:text-gold-400 transition-colors">
                  Featured Surahs
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-gold-400 transition-colors">
                  Free PDF Resources
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-gold-400 transition-colors">
                  Articles & Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">
                  Book Free Trial
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-serif text-cream-50 font-bold text-lg mb-4 border-b border-gold-500/30 pb-2 inline-block">
              Programs
            </h4>
            <ul className="space-y-2.5 text-sm font-medium text-cream-100">
              {PROGRAMS.map((program) => (
                <li key={program.id}>
                  <Link
                    href={`/contact?plan=${program.planKey}`}
                    className="hover:text-gold-400 transition-colors"
                  >
                    {program.title} (${program.priceUSD}/mo)
                  </Link>
                </li>
              ))}
              <li>English & Urdu Instruction</li>
              <li>1-on-1 Private Lessons</li>
              <li>Free 20–30 Min Trial Class</li>
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div>
            <h4 className="font-serif text-cream-50 font-bold text-lg mb-4 border-b border-gold-500/30 pb-2 inline-block">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-sm font-medium text-cream-100">
              <li>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-gold-400 transition-colors"
                >
                  <FaWhatsapp className="text-gold-400 w-4 h-4 flex-shrink-0" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.telUrl}
                  className="flex items-center gap-3 hover:text-gold-400 transition-colors"
                >
                  <FiPhone className="text-gold-400 w-4 h-4 flex-shrink-0" />
                  <span>Call {SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailUrl}
                  className="flex items-center gap-3 hover:text-gold-400 transition-colors break-all"
                >
                  <FiMail className="text-gold-400 w-4 h-4 flex-shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiClock className="text-gold-400 w-4 h-4 flex-shrink-0" />
                <span>Flexible scheduling by appointment</span>
              </li>
              <li className="flex items-center gap-3">
                <FiCheckCircle className="text-gold-400 w-4 h-4 flex-shrink-0" />
                <span>Taught by {SITE_CONFIG.teacherShortName}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold text-cream-100/80">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-gold-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-gold-400 transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
