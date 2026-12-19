import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Amiri } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const arabicFont = Amiri({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B2413",
};

export const metadata: Metadata = {
  title: "Online Quran Classes for Kids & Adults | Hafiz Huzaifa",
  description:
    "Learn Quran online with Hafiz Huzaifa Khan. Personalised Quran reading, Tajweed and Hifz revision classes in English and Urdu. Book a free trial lesson.",
  keywords: [
    "Online Quran Classes",
    "Online Quran Tutor",
    "Learn Quran with Hafiz Huzaifa",
    "Noorani Qaida for Kids",
    "Online Tajweed Classes",
    "Quran Hifz Revision Online",
    "1-on-1 Quran Lessons English and Urdu",
    "Online Quran Classes USA UK Canada Australia",
    "Huzaifa's Online Quran Classes",
  ],
  authors: [{ name: SITE_CONFIG.teacherName }],
  creator: SITE_CONFIG.teacherName,
  publisher: SITE_CONFIG.brandName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Online Quran Classes for Kids & Adults | Hafiz Huzaifa",
    description:
      "Learn Quran online with Hafiz Huzaifa Khan. Personalised 1-on-1 Quran reading, Tajweed, and Hifz revision classes in English and Urdu. Book a free trial lesson.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU", "en_AE"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Quran Classes for Kids & Adults | Hafiz Huzaifa",
    description:
      "Personalised 1-on-1 Quran reading, Tajweed, and Hifz revision classes in English and Urdu with Hafiz Huzaifa Khan.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  verification: {
    google: "googleadaa3567aeb9e360",
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      "name": SITE_CONFIG.brandName,
      "url": SITE_CONFIG.url,
      "logo": `${SITE_CONFIG.url}/logo.png`,
      "email": SITE_CONFIG.email,
      "telephone": SITE_CONFIG.whatsappNumber,
      "description":
        "Huzaifa's Online Quran Classes offers personalised 1-on-1 online Quran reading, Noorani Qaida, Tajweed, and Hifz revision lessons taught by Hafiz Huzaifa Khan in English and Urdu.",
      "founder": {
        "@type": "Person",
        "name": SITE_CONFIG.teacherName,
        "jobTitle": "Online Quran Teacher (Hafiz-e-Quran)",
        "knowsLanguage": ["English", "Urdu"],
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": SITE_CONFIG.whatsappNumber,
        "email": SITE_CONFIG.email,
        "contactType": "customer support",
        "availableLanguage": ["English", "Urdu"],
      },
      "areaServed": [
        "United States",
        "United Kingdom",
        "Canada",
        "Australia",
        "United Arab Emirates",
        "Europe",
        "Pakistan",
      ],
      "sameAs": ["https://github.com/Hkmrkhan/quranpk"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "1-on-1 Online Quran Programs",
        "itemListElement": [
          {
            "@type": "Course",
            "name": "Noorani Qaida & Basic Quran (Starter Plan)",
            "description":
              "8 individual 30-minute classes per month (2 days/week) covering Arabic letters, pronunciation, and Quran reading basics.",
            "provider": {
              "@type": "Organization",
              "name": SITE_CONFIG.brandName,
            },
            "offers": {
              "@type": "Offer",
              "price": "25.00",
              "priceCurrency": "USD",
              "category": "Monthly Tuition",
            },
          },
          {
            "@type": "Course",
            "name": "Quran Reading & Tajweed Rules (Standard Plan)",
            "description":
              "12 individual 30-minute classes per month (3 days/week) focusing on fluent recitation and practical Tajweed rules.",
            "provider": {
              "@type": "Organization",
              "name": SITE_CONFIG.brandName,
            },
            "offers": {
              "@type": "Offer",
              "price": "40.00",
              "priceCurrency": "USD",
              "category": "Monthly Tuition",
            },
          },
          {
            "@type": "Course",
            "name": "Hifz & Revision Program",
            "description":
              "20 individual 45-minute classes per month (5 days/week) with structured Sabaq, Sabqi, and Manzil memorisation and revision.",
            "provider": {
              "@type": "Organization",
              "name": SITE_CONFIG.brandName,
            },
            "offers": {
              "@type": "Offer",
              "price": "75.00",
              "priceCurrency": "USD",
              "category": "Monthly Tuition",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_CONFIG.url}/#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who teaches the online Quran classes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Classes are taught directly 1-on-1 by Hafiz Huzaifa Khan, a Hafiz-e-Quran who completed Quran memorisation at a traditional madrassa in Pakistan. Lessons are conducted in English and Urdu.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I get started?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "You can book a free 20-30 minute introductory trial lesson with no advance payment required. During the trial, Hafiz Huzaifa assesses your reading level and suggests a suitable monthly plan.",
          },
        },
        {
          "@type": "Question",
          "name": "What are the monthly tuition fees?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Monthly tuition plans are $25/month for Starter (8 classes, 30 min each), $40/month for Standard Tajweed (12 classes, 30 min each), and $75/month for Hifz & Revision (20 classes, 45 min each).",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${serifFont.variable} ${arabicFont.variable} scroll-smooth`}
    >
      <head>
        <link rel="author" href="https://quranpk.vercel.app/llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased selection:bg-sage-200 selection:text-sage-900 bg-cream-100 text-sage-900">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
