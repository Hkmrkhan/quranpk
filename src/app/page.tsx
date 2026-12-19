"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import CourseCard from "@/components/CourseCard";
import PricingCard from "@/components/PricingCard";
import ScrollReveal from "@/components/ScrollReveal";
import {
  SITE_CONFIG,
  PROGRAMS,
  PRICING_PLANS,
  COMPARISON_MATRIX,
  getWhatsAppUrl,
} from "@/data/site";

const ReserveSeatModal = dynamic(() => import("@/components/ReserveSeatModal"), {
  ssr: false,
});

import {
  GiBookAura,
  GiTeacher,
  GiFlexibleStar,
  GiClockwork,
  GiHeartKey,
  GiSoundWaves,
} from "react-icons/gi";
import {
  FiCheckCircle,
  FiPlay,
  FiPause,
  FiDownload,
  FiHelpCircle,
  FiSend,
  FiAlertCircle,
  FiShield,
  FiCheck,
  FiX,
  FiMail,
  FiPhone,
  FiVideo,
  FiUser,
  FiAward,
  FiCalendar,
  FiMic,
  FiBookOpen,
} from "react-icons/fi";
import { FaQuran, FaWhatsapp } from "react-icons/fa";

// Recitation Audio Playlist (uses same server8.mp3quran.net sources as /surah/[slug])
const tracks = [
  {
    id: "1",
    surahName: "Surah Al-Fatiha (The Opening)",
    surahArabic: "سورة الفاتحة",
    surahNumber: 1,
    reciter: "Sheikh Mishary Rashid Al-Afasy",
    style: "Hafs 'an 'Asim",
    duration: "00:46",
    audioUrl: "https://server8.mp3quran.net/afs/001.mp3",
  },
  {
    id: "2",
    surahName: "Surah Al-Kahf (The Cave)",
    surahArabic: "سورة الكهف",
    surahNumber: 18,
    reciter: "Sheikh Mishary Rashid Al-Afasy",
    style: "Hafs 'an 'Asim",
    duration: "29:15",
    audioUrl: "https://server8.mp3quran.net/afs/018.mp3",
  },
  {
    id: "3",
    surahName: "Surah Ar-Rahman (The Beneficent)",
    surahArabic: "سورة الرحمن",
    surahNumber: 55,
    reciter: "Sheikh Mishary Rashid Al-Afasy",
    style: "Hafs 'an 'Asim",
    duration: "11:40",
    audioUrl: "https://server8.mp3quran.net/afs/055.mp3",
  },
  {
    id: "4",
    surahName: "Surah Yasin (Ya-Sin)",
    surahArabic: "سورة يس",
    surahNumber: 36,
    reciter: "Sheikh Mishary Rashid Al-Afasy",
    style: "Hafs 'an 'Asim",
    duration: "17:20",
    audioUrl: "https://server8.mp3quran.net/afs/036.mp3",
  },
];

// Downloadable Resources
const downloadableResources = [
  {
    title: "Noorani Qaida Foundation Chart",
    category: "Noorani Qaida",
    fileSize: "2.1 MB",
    format: "PDF Document",
    downloadUrl: "/resources/norani-qaida-foundation.pdf",
    fileName: "Norani_Qaida_Foundation_Chart.pdf",
    description:
      "Beginner Noorani Qaida charts with joint letter recognition and short vowels (Fatha, Kasra, Damma).",
  },
  {
    title: "Essential Tajweed Rules Quick Reference Chart",
    category: "Tajweed Guide",
    fileSize: "2.4 MB",
    format: "PDF Document",
    downloadUrl: "/resources/essential-tajweed-rules.pdf",
    fileName: "Essential_Tajweed_Rules_Guide.pdf",
    description:
      "A visual summary of Noon Sakinah, Meem Sakinah, Mudood (elongations), and Makharij.",
  },
  {
    title: "Daily Quranic Memorisation (Hifz) Logbook",
    category: "Study Tool",
    fileSize: "3.1 MB",
    format: "Printable PDF",
    downloadUrl: "/resources/daily-hifz-logbook.pdf",
    fileName: "Daily_Quranic_Hifz_Logbook.pdf",
    description:
      "A 30-day structured tracker for recording daily Sabaq, Sabqi, and Manzil revisions.",
  },
];

// Honest Why Learn With Hafiz Huzaifa Cards
const whyChooseUs = [
  {
    icon: GiTeacher,
    title: "Direct 1-on-1 Teacher Access",
    description:
      "Learn directly with Hafiz Huzaifa Khan every lesson — no rotating strangers, consistent teaching style, and personal attention.",
  },
  {
    icon: GiFlexibleStar,
    title: "Patient, Supportive Pace",
    description:
      "Lessons are tailored to each child's or adult's reading level so students build genuine confidence without pressure.",
  },
  {
    icon: GiSoundWaves,
    title: "English & Urdu Instruction",
    description:
      "Clear explanations of pronunciation, Makharij, and essential Tajweed rules in whichever language feels most comfortable.",
  },
  {
    icon: GiClockwork,
    title: "Flexible Scheduling",
    description:
      "Book consistent weekday or weekend time slots coordinated by appointment to suit your local time zone.",
  },
  {
    icon: GiHeartKey,
    title: "Free Trial Before Any Payment",
    description:
      "Meet Hafiz Huzaifa on a complimentary 20–30 minute introductory lesson before choosing a monthly plan.",
  },
  {
    icon: GiBookAura,
    title: "Structured Practice & Updates",
    description:
      "Follow a clear weekly lesson plan with free printable worksheets and simple progress updates via WhatsApp or email.",
  },
];

// Honest Expectations Cards (replaces fabricated student testimonials)
const learningExpectations = [
  {
    badge: "Step 1 — Assessment",
    title: "Gentle Level Check",
    description:
      "Your free introductory class starts with a friendly conversation and a short reading check so we know exactly where to begin — whether Noorani Qaida, fluent recitation, or Hifz revision.",
    footer: "No advance payment",
    tag: "20–30 Min Trial",
  },
  {
    badge: "Step 2 — Consistency",
    title: "Clear Weekly Routine",
    description:
      "Every paid plan follows a fixed number of weekly classes and exact lesson lengths — 30 minutes for Starter and Standard, and 45 minutes for Hifz — so families can plan easily.",
    footer: "English & Urdu",
    tag: "1-on-1 Live",
  },
  {
    badge: "Step 3 — Progress",
    title: "Honest Feedback & Revision",
    description:
      "Alongside new lessons, each session includes gentle pronunciation correction and revision so learners retain what they study and parents always know how progress is going.",
    footer: "Direct teacher contact",
    tag: "WhatsApp & Email",
  },
];

// FAQ List
const faqs = [
  {
    q: "How do the 1-on-1 online classes work?",
    a: "Classes are held live online via Zoom or Google Meet. You connect 1-on-1 with Hafiz Huzaifa Khan, who shares Noorani Qaida or Quran pages on screen and guides your pronunciation in real time.",
  },
  {
    q: "Do I need to pay before the free trial class?",
    a: "No. New students start with a free 20–30 minute introductory lesson with no advance payment required. You only choose a monthly plan and complete payment once you are happy to continue.",
  },
  {
    q: "Which languages are classes taught in?",
    a: "All lessons can be taught in English, Urdu, or a mix of both depending on the student's comfort level.",
  },
  {
    q: "How do scheduling and rescheduling work?",
    a: "Because classes are taught directly by Hafiz Huzaifa, available slots are agreed upon individually by appointment across different time zones. Please send a WhatsApp message or email ahead of time if you need to reschedule a class.",
  },
  {
    q: "Who are these classes best suited for?",
    a: "Classes are ideal for children, teenagers, and adult learners seeking patient 1-on-1 help with Noorani Qaida, Quran reading, Tajweed rules, or Hifz revision directly with Hafiz Huzaifa Khan.",
  },
];

export default function Home() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>("1");
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string>("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedModalCourse, setSelectedModalCourse] = useState(PROGRAMS[1].optionValue);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: PROGRAMS[1].optionValue,
    message: "",
    website: "", // Honeypot field
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

  const currentTrack = tracks.find((t) => t.id === selectedTrackId) || tracks[0];

  // Clean up audio on unmount
  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      if (audioEl) {
        audioEl.pause();
      }
    };
  }, []);

  const handleToggleTrack = (trackId: string) => {
    setAudioError("");
    const audio = audioRef.current;
    const track = tracks.find((t) => t.id === trackId);
    if (!track) return;

    if (selectedTrackId === trackId && isAudioPlaying) {
      audio?.pause();
      setIsAudioPlaying(false);
      return;
    }

    setSelectedTrackId(trackId);
    if (audio) {
      if (audio.src !== track.audioUrl) {
        audio.src = track.audioUrl;
      }
      audio
        .play()
        .then(() => setIsAudioPlaying(true))
        .catch(() => {
          setIsAudioPlaying(false);
          setAudioError("Audio stream could not play right now. You can also visit a Surah page to listen.");
        });
    }
  };

  const openPaymentModal = (courseName?: string) => {
    if (courseName) setSelectedModalCourse(courseName);
    setIsModalOpen(true);
  };

  // Passes the chosen program directly into the Free Trial form state and scrolls to it
  const handleSelectProgramForTrial = (optionValue: string) => {
    setFormData((prev) => ({ ...prev, course: optionValue }));
    setStatus("idle");
    setResponseMsg("");
    const el = document.getElementById("contact-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setTimeout(() => {
      const nameInput = document.getElementById("trial-name");
      nameInput?.focus({ preventScroll: true });
    }, 600);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setResponseMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          formType: "trial_inquiry",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setResponseMsg(
          data.message ||
            "Thank you! Hafiz Huzaifa will contact you within 24 hours to arrange your free trial class."
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          course: formData.course,
          message: "",
          website: "",
        });
      } else {
        setStatus("error");
        setResponseMsg(data.error || "Failed to submit request.");
      }
    } catch {
      setStatus("error");
      setResponseMsg("An error occurred. Please check your connection or message us on WhatsApp.");
    }
  };

  return (
    <div className="space-y-24 pb-16 overflow-hidden">
      {/* Hidden audio element for real recitation playback */}
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => setIsAudioPlaying(false)}
        onError={() => {
          setIsAudioPlaying(false);
          setAudioError("Audio stream unavailable right now. Please try another Surah.");
        }}
      />

      {/* Payment Confirmation Modal (for confirmed students after free trial) */}
      <ReserveSeatModal
        key={isModalOpen ? `open-${selectedModalCourse}` : "closed"}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultCourse={selectedModalCourse}
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center pt-28 pb-16 bg-islamic-pattern">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sage-300/30 rounded-full blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <ScrollReveal direction="down" delay={0.1}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-sage-100 text-sage-900 border border-sage-300 shadow-xs">
                  <FaQuran className="text-gold-600 animate-bounce" />
                  Personalised 1-on-1 Quran Lessons
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-sage-900 leading-tight tracking-tight">
                  Learn Quran Online with{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-800 via-sage-700 to-gold-600">
                    Hafiz Huzaifa
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3}>
                <p className="font-serif font-arabic text-2xl sm:text-3xl text-sage-900 font-bold my-2">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <p className="text-sage-900 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                  Learn Quran reading, Tajweed and Hifz through personalised online lessons for children and adults, available in English and Urdu.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.4}>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <motion.a
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    href="#contact-section"
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-sage-700 text-cream-50 font-extrabold text-base hover:bg-sage-800 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 border border-sage-600"
                  >
                    <FiCalendar className="w-5 h-5 text-gold-400" />
                    <span>Book Your Free Trial Class</span>
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-cream-50 text-sage-900 font-extrabold text-base hover:bg-sage-100 transition-all duration-300 shadow-sm border border-sage-300 flex items-center justify-center gap-2"
                  >
                    <FaWhatsapp className="w-5 h-5 text-sage-700" />
                    <span>Contact on WhatsApp</span>
                  </motion.a>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.5}>
                <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm font-bold text-sage-900">
                  <div className="flex items-center gap-1.5">
                    <FiCheckCircle className="text-gold-600 w-4 h-4 flex-shrink-0" />
                    <span>Hafiz-e-Quran</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiCheckCircle className="text-gold-600 w-4 h-4 flex-shrink-0" />
                    <span>Individual lessons</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiCheckCircle className="text-gold-600 w-4 h-4 flex-shrink-0" />
                    <span>English &amp; Urdu</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiCheckCircle className="text-gold-600 w-4 h-4 flex-shrink-0" />
                    <span>Flexible scheduling</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Card — Free Trial Journey */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="left" delay={0.3}>
                <motion.div
                  whileHover={{ y: -6, rotateY: 3 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="relative mx-auto max-w-md"
                >
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-gold-400/30 to-sage-400/30 blur-xl opacity-70 animate-pulse" />
                  <div className="relative rounded-3xl bg-cream-50 p-8 shadow-2xl border border-sage-300 space-y-6">
                    <div className="text-center space-y-3 border-b border-sage-200 pb-6">
                      <motion.div
                        whileHover={{ scale: 1.08, rotate: 3 }}
                        className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-gold-400 shadow-xl relative bg-sage-950 p-0.5 cursor-pointer"
                      >
                        <img
                          src="/logo.png"
                          alt="Huzaifa's Online Quran Classes Seal"
                          className="w-full h-full object-cover rounded-full"
                        />
                      </motion.div>
                      <h3 className="font-serif font-bold text-2xl text-sage-900">
                        Start With a Free Trial
                      </h3>
                      <p className="text-xs sm:text-sm text-sage-900 font-medium">
                        No advance payment required before meeting your teacher.
                      </p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-sage-50 border border-sage-200">
                        <span className="font-bold text-sage-900">1. Book Free Trial</span>
                        <span className="text-xs text-gold-600 font-extrabold">20–30 Min</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-sage-50 border border-sage-200">
                        <span className="font-bold text-sage-900">2. Reading Assessment</span>
                        <span className="text-xs text-gold-600 font-extrabold">Meet Huzaifa</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-sage-50 border border-sage-200">
                        <span className="font-bold text-sage-900">3. Choose Monthly Plan</span>
                        <span className="text-xs text-gold-600 font-extrabold">$25 / $40 / $75</span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href="#contact-section"
                        className="w-full text-center py-3.5 rounded-full bg-gold-400 text-sage-900 font-extrabold text-sm hover:bg-gold-300 transition-colors shadow-md flex items-center justify-center gap-2"
                      >
                        <FiCalendar />
                        <span>Book Free Trial Class</span>
                      </motion.a>
                      <button
                        type="button"
                        onClick={() => openPaymentModal()}
                        className="w-full text-center py-2 text-xs font-bold text-sage-800 hover:text-sage-900 underline cursor-pointer"
                      >
                        Already confirmed a plan? View payment details
                      </button>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MEET YOUR TEACHER SECTION */}
      <section
        id="teacher-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28"
      >
        <div className="bg-cream-50 rounded-3xl border border-sage-300 shadow-lg p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Teacher Bio Column */}
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal direction="up">
                <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-sage-100 text-sage-900 border border-sage-300">
                  Meet Your Teacher
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-sage-900 mt-3 leading-tight">
                  {SITE_CONFIG.teacherName}
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <div className="space-y-3 text-sage-900 font-medium text-sm sm:text-base leading-relaxed">
                  <p className="font-serif font-bold text-lg text-sage-800">
                    Assalamu Alaikum!
                  </p>
                  <p>
                    I am a Hafiz-e-Quran who completed Quran memorisation at a traditional madrassa in Pakistan.
                  </p>
                  <p>
                    I offer personalised online Quran lessons focusing on correct pronunciation, essential Tajweed rules, Quran reading and Hifz revision.
                  </p>
                  <p>
                    My aim is to help children and adults develop confidence in Quran recitation through patient, supportive and structured lessons.
                  </p>
                  <p>
                    Classes are available in English and Urdu. Book a free introductory lesson to experience my teaching approach.
                  </p>
                </div>
              </ScrollReveal>

              {/* Credentials / Preview Placeholders */}
              <ScrollReveal direction="up" delay={0.15}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-sage-50 border border-sage-200 flex items-start gap-2.5">
                    <FiAward className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-sage-900">Hifz Certificate</p>
                      <p className="text-[11px] text-sage-700 font-medium">
                        Madrassa certificate (redacted copy coming soon)
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-sage-50 border border-sage-200 flex items-start gap-2.5">
                    <FiMic className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-sage-900">Recitation Sample</p>
                      <p className="text-[11px] text-sage-700 font-medium">
                        Teacher audio recording (coming soon)
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-sage-50 border border-sage-200 flex items-start gap-2.5">
                    <FiBookOpen className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-sage-900">Tajweed Demo</p>
                      <p className="text-[11px] text-sage-700 font-medium">
                        Short teaching clip (coming soon)
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href="#contact-section"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sage-700 text-cream-50 font-extrabold text-sm hover:bg-sage-800 transition-colors shadow-md"
                  >
                    <FiCalendar className="text-gold-400" />
                    <span>Book Your Free Trial Class</span>
                  </a>
                  <a
                    href={getWhatsAppUrl("Assalamu Alaikum Hafiz Huzaifa, I would like to ask about online Quran classes.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cream-100 text-sage-900 border border-sage-300 font-extrabold text-sm hover:bg-sage-100 transition-colors"
                  >
                    <FaWhatsapp className="text-sage-700 w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Teacher Photo & Intro Video Placeholders */}
            <div className="lg:col-span-5 space-y-5">
              {/* Photo Placeholder Card */}
              <ScrollReveal direction="left" delay={0.15}>
                <div className="rounded-2xl bg-sage-900 border-2 border-gold-400/60 p-6 text-cream-50 shadow-xl flex flex-col sm:flex-row lg:flex-col items-center gap-5 text-center sm:text-left lg:text-center">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-sage-800 border-2 border-gold-400 flex flex-col items-center justify-center flex-shrink-0 shadow-inner">
                    <FiUser className="w-10 h-10 text-gold-400" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sage-200 mt-1">
                      Photo Placeholder
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-xl text-cream-50">
                      {SITE_CONFIG.teacherName}
                    </h3>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-gold-400">
                      Hafiz-e-Quran • English &amp; Urdu
                    </p>
                    <p className="text-xs text-sage-200 font-medium pt-1">
                      Teacher portrait will be added here soon.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Intro Video Placeholder Card */}
              <ScrollReveal direction="left" delay={0.25}>
                <div className="rounded-2xl bg-sage-50 border border-dashed border-sage-400 p-6 text-center space-y-3 shadow-xs">
                  <div className="w-14 h-14 mx-auto rounded-full bg-sage-900 text-gold-400 border-2 border-gold-400 flex items-center justify-center shadow-md">
                    <FiVideo className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gold-400/20 text-gold-600 border border-gold-400/40 mb-1.5">
                      Video Placeholder • 02:00
                    </span>
                    <h4 className="font-serif font-bold text-lg text-sage-900">
                      2-Minute English Introduction Video
                    </h4>
                    <p className="text-xs text-sage-800 font-medium mt-1">
                      Short welcome video and Quran recitation sample by {SITE_CONFIG.teacherShortName} coming soon.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRUTHFUL HIGHLIGHTS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <ScrollReveal direction="zoom">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-sage-900 rounded-3xl p-8 sm:p-12 text-cream-50 shadow-xl border border-sage-800 relative overflow-hidden"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
              <motion.div whileHover={{ scale: 1.06 }} className="space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">
                  1-on-1
                </p>
                <p className="text-xs sm:text-sm text-cream-50 font-bold">Personalised Lessons</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.06 }} className="space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">
                  Hafiz
                </p>
                <p className="text-xs sm:text-sm text-cream-50 font-bold">Madrassa-Trained</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.06 }} className="space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">
                  EN / UR
                </p>
                <p className="text-xs sm:text-sm text-cream-50 font-bold">English &amp; Urdu</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.06 }} className="space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-gold-400">
                  Free
                </p>
                <p className="text-xs sm:text-sm text-cream-50 font-bold">Introductory Trial</p>
              </motion.div>
            </div>
          </motion.div>
        </ScrollReveal>
      </section>

      {/* 4. PROGRAMS SHOWCASE SECTION */}
      <section
        id="courses-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10"
      >
        <SectionHeading
          badge="Structured Learning Tracks"
          title="1-on-1 Quran Programs"
          subtitle="Clear weekly schedules and exact class durations taught directly by Hafiz Huzaifa Khan in English or Urdu."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROGRAMS.map((course, idx) => (
            <ScrollReveal key={course.id} direction="up" delay={idx * 0.12}>
              <CourseCard course={course} onSelect={handleSelectProgramForTrial} />
            </ScrollReveal>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/courses"
            className="px-8 py-3.5 rounded-full bg-cream-50 text-sage-900 border border-sage-300 font-extrabold text-sm hover:bg-sage-100 transition-all shadow-xs inline-flex items-center gap-2"
          >
            <span>View Full Programs Page</span>
          </Link>
        </div>
      </section>

      {/* 5. WHY CHOOSE US SECTION */}
      <section className="bg-sage-50 py-20 border-y border-sage-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge="Personal Approach"
            title="Why Learn With Hafiz Huzaifa"
            subtitle="Honest, approachable, and structured online lessons focused on steady Quran recitation progress."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={idx} direction="zoom" delay={idx * 0.08}>
                  <motion.div
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="bg-cream-50 rounded-2xl p-8 border border-sage-300 shadow-xs hover:shadow-lg transition-all duration-300 group h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-sage-100 text-sage-800 flex items-center justify-center text-2xl mb-6 group-hover:bg-sage-700 group-hover:text-gold-400 transition-colors">
                        <Icon />
                      </div>
                      <h3 className="font-serif font-bold text-xl text-sage-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sage-900 font-medium text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact-section"
              className="px-8 py-3.5 rounded-full bg-sage-700 text-cream-50 font-extrabold text-sm hover:bg-sage-800 transition-all shadow-md inline-flex items-center gap-2"
            >
              <FiCalendar className="text-gold-400" />
              <span>Book Your Free Trial Class</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* 6. AUDIO RECITATIONS SANCTUARY SECTION */}
      <section
        id="recitations-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-10"
      >
        <SectionHeading
          badge="Audio Sanctuary"
          title="Inspiring Quran Recitations"
          subtitle="Listen to well-known recitations to train your Tajweed ear. Hafiz Huzaifa's personal recitation sample will be added here soon."
        />

        {/* Player Card */}
        <ScrollReveal direction="zoom">
          <div className="bg-gradient-to-r from-sage-800 to-sage-900 rounded-3xl p-6 sm:p-8 text-cream-50 shadow-2xl border border-sage-700 flex flex-col md:flex-row items-center justify-between gap-6 mb-4">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="w-14 h-14 rounded-2xl bg-gold-500/20 border border-gold-400/40 text-gold-400 flex items-center justify-center text-2xl flex-shrink-0">
                <FaQuran className={isAudioPlaying ? "animate-pulse" : ""} />
              </div>
              <div>
                <span className="text-xs text-gold-400 font-extrabold tracking-wider uppercase block">
                  {isAudioPlaying ? "Currently Playing" : "Ready to Play"}
                </span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-cream-50">
                  {currentTrack.surahName}
                </h3>
                <p className="text-xs sm:text-sm text-sage-100 font-medium">
                  {currentTrack.reciter} • {currentTrack.style}
                </p>
              </div>
            </div>

            {/* Waveform Bars */}
            <div className="flex items-center gap-1.5 h-10 px-4">
              {[45, 75, 35, 95, 55, 85, 45, 100, 65, 35, 85, 55, 90, 40].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isAudioPlaying ? [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] : "25%",
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: i * 0.05,
                  }}
                  className="w-1.5 bg-gold-400 rounded-full"
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleToggleTrack(currentTrack.id)}
                aria-label={isAudioPlaying ? "Pause recitation" : "Play recitation"}
                className="w-12 h-12 rounded-full bg-gold-400 text-sage-900 flex items-center justify-center text-xl font-extrabold shadow-md hover:bg-gold-300 transition-transform cursor-pointer"
              >
                {isAudioPlaying ? <FiPause /> : <FiPlay className="ml-0.5" />}
              </motion.button>
              <span className="text-xs text-gold-300 font-mono font-bold">
                {currentTrack.duration}
              </span>
            </div>
          </div>
          {audioError && (
            <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2 text-center">
              {audioError}
            </p>
          )}
        </ScrollReveal>

        {/* Surah Track List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tracks.map((track, idx) => {
            const isSelected = selectedTrackId === track.id && isAudioPlaying;
            return (
              <ScrollReveal key={track.id} direction="up" delay={idx * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-cream-50 border-gold-500 shadow-md ring-1 ring-gold-400/40"
                      : "bg-cream-50 hover:bg-cream-100 border-sage-300 shadow-xs"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleToggleTrack(track.id)}
                      aria-label={isSelected ? `Pause ${track.surahName}` : `Play ${track.surahName}`}
                      className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-sage-700 text-gold-400 shadow-md"
                          : "bg-sage-100 text-sage-900 hover:bg-sage-200"
                      }`}
                    >
                      {isSelected ? <FiPause /> : <FiPlay className="ml-0.5" />}
                    </button>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-gold-600 bg-gold-400/15 px-2 py-0.5 rounded flex-shrink-0">
                          #{track.surahNumber}
                        </span>
                        <h4 className="font-serif font-bold text-sage-900 text-base truncate">
                          {track.surahName}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-sage-900 font-medium mt-1 truncate">
                        {track.reciter} • <span className="italic">{track.style}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="font-serif font-arabic text-lg font-bold text-sage-800 block">
                      {track.surahArabic}
                    </span>
                    <span className="text-xs text-sage-900 font-mono font-bold mt-0.5 block">
                      {track.duration}
                    </span>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Teacher's Own Recitation Placeholder */}
        <div className="bg-cream-50 rounded-2xl border border-dashed border-sage-400 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <div className="w-12 h-12 rounded-full bg-sage-100 text-sage-800 border border-sage-300 flex items-center justify-center flex-shrink-0">
              <FiMic className="w-5 h-5 text-gold-600" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-sage-900">
                Recitation Sample by {SITE_CONFIG.teacherName} (Coming Soon)
              </h4>
              <p className="text-xs sm:text-sm text-sage-800 font-medium">
                Placeholder for a direct audio sample so prospective students can hear {SITE_CONFIG.teacherShortName}&rsquo;s recitation and Tajweed style.
              </p>
            </div>
          </div>
          <a
            href={getWhatsAppUrl("Assalamu Alaikum, could you share a short recitation sample on WhatsApp?")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-sage-700 text-cream-50 text-xs font-extrabold hover:bg-sage-800 transition-colors flex-shrink-0 inline-flex items-center gap-2"
          >
            <FaWhatsapp className="text-gold-400" />
            <span>Request on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* 7. FREE RESOURCES SECTION */}
      <section
        id="resources-section"
        className="bg-sage-50 py-20 border-y border-sage-200 scroll-mt-28 space-y-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            badge="Free PDF Downloads"
            title="Printable Study Worksheets & Charts"
            subtitle="Helpful guides to support home practice between your live 1-on-1 Quran lessons."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {downloadableResources.map((res, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="bg-cream-50 rounded-2xl p-8 border border-sage-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="px-3 py-1 rounded-md text-xs font-extrabold uppercase tracking-wider bg-sage-100 text-sage-900 border border-sage-300">
                        {res.category}
                      </span>
                      <span className="text-xs font-bold text-sage-900 font-mono">
                        {res.fileSize}
                      </span>
                    </div>
                    <h3 className="font-serif font-bold text-lg text-sage-900 mb-2">
                      {res.title}
                    </h3>
                    <p className="text-sage-900 font-medium text-sm leading-relaxed mb-6">
                      {res.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-sage-200 flex items-center justify-between">
                    <span className="text-xs text-gold-600 font-bold flex items-center gap-1">
                      <FiCheckCircle /> Free PDF
                    </span>
                    <a
                      href={res.downloadUrl}
                      download={res.fileName}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage-700 text-cream-50 text-xs font-bold hover:bg-sage-800 transition-colors shadow-xs"
                    >
                      <FiDownload className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRICING SECTION */}
      <section
        id="pricing-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28 space-y-12"
      >
        <SectionHeading
          badge="Simple Monthly Plans"
          title="Transparent Tuition Pricing ($25, $40, $75)"
          subtitle="Start with a free introductory lesson first. Choose a monthly plan only after your trial class."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {PRICING_PLANS.map((plan, idx) => (
            <ScrollReveal key={plan.id} direction="up" delay={idx * 0.15}>
              <PricingCard plan={plan} onSelect={handleSelectProgramForTrial} />
            </ScrollReveal>
          ))}
        </div>

        {/* Guarantee Banner */}
        <ScrollReveal direction="zoom">
          <div className="bg-cream-50 p-8 rounded-3xl border border-gold-500 shadow-md flex flex-col md:flex-row items-center gap-6 text-center md:text-left max-w-4xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-gold-400/20 text-gold-600 border border-gold-400/40 flex items-center justify-center text-3xl flex-shrink-0">
              <FiShield className="animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-xl text-sage-900">
                Try First, Pay Only When Ready
              </h3>
              <p className="text-sage-900 font-medium text-sm leading-relaxed">
                Every new student receives a free 20–30 minute introductory lesson before any tuition payment is requested. Paid enrollments also include a 7-day refund guarantee if classes are not the right fit.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Feature Matrix */}
        <ScrollReveal direction="up">
          <div className="bg-cream-50 rounded-3xl border border-sage-300 shadow-xs overflow-hidden max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-sage-900 text-cream-50 font-serif border-b border-sage-800">
                    <th className="p-5 font-extrabold text-base">Plan Feature</th>
                    <th className="p-5 text-center font-extrabold">Starter ($25/mo)</th>
                    <th className="p-5 text-center font-extrabold text-gold-400">
                      Standard ($40/mo)
                    </th>
                    <th className="p-5 text-center font-extrabold">Hifz ($75/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-200 text-sage-900 font-semibold">
                  {COMPARISON_MATRIX.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-cream-50" : "bg-cream-100"}>
                      <td className="p-5 font-bold">{row.feature}</td>
                      <td className="p-5 text-center font-extrabold text-sage-900">
                        {typeof row.starter === "boolean" ? (
                          row.starter ? (
                            <FiCheck className="mx-auto text-sage-700 w-5 h-5" />
                          ) : (
                            <FiX className="mx-auto text-sage-400 w-4 h-4" />
                          )
                        ) : (
                          <span className="text-xs font-bold">{row.starter}</span>
                        )}
                      </td>
                      <td className="p-5 text-center font-extrabold text-sage-900 bg-gold-400/10">
                        {typeof row.standard === "boolean" ? (
                          row.standard ? (
                            <FiCheck className="mx-auto text-gold-600 w-5 h-5" />
                          ) : (
                            <FiX className="mx-auto text-sage-400 w-4 h-4" />
                          )
                        ) : (
                          <span className="text-xs font-extrabold text-sage-900">
                            {row.standard}
                          </span>
                        )}
                      </td>
                      <td className="p-5 text-center font-extrabold text-sage-900">
                        {typeof row.hifz === "boolean" ? (
                          row.hifz ? (
                            <FiCheck className="mx-auto text-sage-700 w-5 h-5" />
                          ) : (
                            <FiX className="mx-auto text-sage-400 w-4 h-4" />
                          )
                        ) : (
                          <span className="text-xs font-bold">{row.hifz}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => openPaymentModal(formData.course)}
            className="text-sm font-bold text-sage-800 hover:text-sage-900 underline cursor-pointer"
          >
            Already completed your free trial? Open payment &amp; receipt confirmation modal
          </button>
        </div>
      </section>

      {/* 9. WHAT TO EXPECT IN EVERY LESSON (replaces unverified testimonials) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          badge="How Lessons Work"
          title="What You Can Expect in Every Class"
          subtitle="Genuine student reviews will be published here with permission as new cohorts complete their first months."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {learningExpectations.map((item, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="bg-cream-50 p-8 rounded-2xl border border-sage-300 shadow-xs space-y-4 h-full flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-gold-400/20 text-gold-600 border border-gold-400/40">
                    {item.badge}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-sage-900">
                    {item.title}
                  </h3>
                  <p className="text-sage-900 font-medium text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-sage-200 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sage-800">{item.footer}</span>
                  <span className="text-xs font-bold px-2.5 py-1 bg-sage-100 rounded-full text-sage-900">
                    {item.tag}
                  </span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 10. FAQ ACCORDION SECTION */}
      <section className="bg-sage-50 py-16 border-y border-sage-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            badge="Got Questions?"
            title="Frequently Asked Questions"
            subtitle="Clear answers about free trials, scheduling, languages, and how lessons work."
          />

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.08}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="bg-cream-50 p-6 rounded-2xl border border-sage-300 shadow-xs space-y-2"
                >
                  <h4 className="font-serif font-bold text-lg text-sage-900 flex items-center gap-2">
                    <FiHelpCircle className="text-gold-600 flex-shrink-0" />
                    {faq.q}
                  </h4>
                  <p className="text-sage-900 font-medium text-sm sm:text-base leading-relaxed pl-6">
                    {faq.a}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center pt-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact-section"
              className="px-8 py-3.5 rounded-full bg-sage-700 text-cream-50 font-extrabold text-sm hover:bg-sage-800 transition-all shadow-md inline-flex items-center gap-2"
            >
              <FiCalendar className="text-gold-400" />
              <span>Book Your Free Trial Class</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* 11. INTERACTIVE CONTACT & FREE TRIAL FORM SECTION */}
      <section
        id="contact-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28"
      >
        <SectionHeading
          badge="Start Learning Today"
          title="Book Your Free Trial Class"
          subtitle="Send a trial request below or reach Hafiz Huzaifa directly on WhatsApp or email. No advance payment required."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="up">
              <div className="bg-cream-50 p-8 sm:p-10 rounded-3xl border border-sage-300 shadow-md">
                <h3 className="font-serif text-2xl font-bold text-sage-900 mb-2">
                  Send Free Trial Inquiry
                </h3>
                <p className="text-sm font-semibold text-sage-800 mb-6">
                  Hafiz Huzaifa will reply within 24 hours to confirm your free introductory lesson.
                </p>

                {status === "success" && (
                  <div
                    role="status"
                    className="mb-6 p-4 rounded-xl bg-sage-100 border border-sage-300 text-sage-900 text-sm flex items-start gap-3"
                  >
                    <FiCheckCircle className="text-sage-700 w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold text-base">Request Sent Successfully!</p>
                      <p className="text-xs font-bold mt-1 text-sage-900">{responseMsg}</p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
                  >
                    <FiAlertCircle className="text-red-600 w-5 h-5 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold">Submission Error</p>
                      <p className="text-xs font-semibold mt-1 text-red-800">{responseMsg}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleFormSubmit} className="space-y-5">
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleFormChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="trial-name"
                        className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="trial-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="e.g. Zakariya Ahmad"
                        className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="trial-email"
                        className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="trial-email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="trial-phone"
                        className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
                      >
                        WhatsApp / Phone Number
                      </label>
                      <input
                        id="trial-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        placeholder="+44 7700 900000"
                        className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="trial-course"
                        className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
                      >
                        Interested Program
                      </label>
                      <select
                        id="trial-course"
                        name="course"
                        value={formData.course}
                        onChange={handleFormChange}
                        className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-extrabold text-sage-900 focus:outline-none focus:ring-2 focus:ring-sage-700"
                      >
                        {PROGRAMS.map((program) => (
                          <option key={program.id} value={program.optionValue}>
                            {program.optionValue}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-message"
                      className="block text-xs font-extrabold uppercase tracking-wider text-sage-900 mb-1.5"
                    >
                      Preferred Days, Time Zone &amp; Goals *
                    </label>
                    <textarea
                      id="trial-message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Please share the student's age, current reading level, preferred language (English/Urdu), and time zone..."
                      className="w-full px-4 py-3 rounded-xl bg-cream-100 border border-sage-300 text-sm font-semibold text-sage-900 placeholder:text-sage-700/70 focus:outline-none focus:ring-2 focus:ring-sage-700"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-full bg-sage-700 text-cream-50 font-extrabold text-sm sm:text-base hover:bg-sage-800 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 border border-sage-600 disabled:opacity-50 cursor-pointer"
                  >
                    <FiSend className="w-4 h-4 text-gold-400" />
                    <span>
                      {status === "loading" ? "Submitting..." : "Request Free Trial Class"}
                    </span>
                  </motion.button>
                </form>
              </div>
            </ScrollReveal>
          </div>

          {/* Direct Contact Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="bg-sage-900 text-cream-50 p-8 rounded-3xl shadow-xl border border-sage-800 space-y-6">
                <h3 className="font-serif font-bold text-2xl border-b border-sage-800 pb-4 text-cream-50">
                  Direct Contact Options
                </h3>

                <div className="space-y-5 text-sm sm:text-base font-semibold">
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
                      <h4 className="font-extrabold text-cream-50 group-hover:text-gold-400 transition-colors">
                        WhatsApp (Primary Contact)
                      </h4>
                      <p className="text-xs sm:text-sm text-gold-300 font-mono mt-0.5">
                        {SITE_CONFIG.whatsappDisplay}
                      </p>
                      <p className="text-xs text-cream-100/80 mt-0.5">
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
                      <h4 className="font-extrabold text-cream-50 group-hover:text-gold-400 transition-colors">
                        Email
                      </h4>
                      <p className="text-xs sm:text-sm text-gold-300 mt-0.5 break-all">
                        {SITE_CONFIG.email}
                      </p>
                      <p className="text-xs text-cream-100/80 mt-0.5">
                        Send questions and trial inquiries
                      </p>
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
                      <h4 className="font-extrabold text-cream-50 group-hover:text-gold-400 transition-colors">
                        Phone Call
                      </h4>
                      <p className="text-xs sm:text-sm text-gold-300 font-mono mt-0.5">
                        {SITE_CONFIG.whatsappDisplay}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 pt-2 border-t border-sage-800">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 border border-gold-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <FiVideo className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-cream-50">Free Trial Class</h4>
                      <p className="text-xs sm:text-sm text-cream-100 mt-0.5">
                        Meet {SITE_CONFIG.teacherShortName} on a 20–30 minute video call via Zoom or Google Meet.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.3}>
              <div className="bg-cream-50 p-6 rounded-3xl border border-sage-300 shadow-xs text-center space-y-2">
                <p className="font-serif font-arabic text-xl font-bold text-sage-900">
                  خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
                </p>
                <p className="text-xs sm:text-sm font-serif font-bold text-sage-900 italic">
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
