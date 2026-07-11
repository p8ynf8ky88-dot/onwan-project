import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://onwan-clean.sa"; // replace with the real production domain

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "عنوان النظافة | تنظيف منازل وكنب وسجاد بالمدينة المنورة",
    template: "%s | عنوان النظافة",
  },
  description:
    "عنوان النظافة تقدّم خدمات تنظيف احترافية للمنازل والكنب والسجاد والستائر داخل المدينة المنورة، بفريق مدرب ومواد آمنة وضمان جودة. احجز الآن عبر واتساب.",
  keywords: [
    "تنظيف منازل المدينة المنورة",
    "شركة تنظيف بالمدينة المنورة",
    "تنظيف كنب المدينة المنورة",
    "تنظيف سجاد",
    "تنظيف ستائر",
    "عنوان النظافة",
  ],
  authors: [{ name: "عنوان النظافة" }],
  applicationName: "عنوان النظافة",
  alternates: {
    canonical: SITE_URL,
    languages: { "ar-SA": SITE_URL },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: SITE_URL,
    siteName: "عنوان النظافة",
    title: "عنوان النظافة | تنظيف منازل وكنب وسجاد بالمدينة المنورة",
    description:
      "خدمات تنظيف احترافية للمنازل والكنب والسجاد والستائر داخل المدينة المنورة. فريق محترف، مواد آمنة، وضمان جودة.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "عنوان النظافة - خدمات تنظيف احترافية",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "عنوان النظافة | تنظيف منازل وكنب وسجاد بالمدينة المنورة",
    description:
      "خدمات تنظيف احترافية للمنازل والكنب والسجاد والستائر داخل المدينة المنورة.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "عنوان النظافة",
  image: `${SITE_URL}/og-image.jpg`,
  "@id": SITE_URL,
  url: SITE_URL,
  telephone: "+966504933043",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "المدينة المنورة",
    addressRegion: "منطقة المدينة المنورة",
    addressCountry: "SA",
  },
  areaServed: { "@type": "City", name: "المدينة المنورة" },
  sameAs: [
    "https://www.instagram.com/Onwan_clean",
    "https://www.tiktok.com/@Onwan_clean",
    "https://www.snapchat.com/add/Onwan_clean",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "تنظيف الكنب" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "تنظيف السجاد" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "تنظيف الستائر" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "تنظيف المنازل" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "تنظيف المجالس" } },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "127",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "كم تستغرق الخدمة؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "تختلف المدة حسب حجم المكان ونوع الخدمة، فتنظيف الكنب أو السجاد يستغرق عادة من ساعة إلى ساعتين، بينما تنظيف المنزل الكامل قد يستغرق من 3 إلى 5 ساعات.",
      },
    },
    {
      "@type": "Question",
      name: "هل تستخدمون مواد آمنة؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، نستخدم فقط مواد تنظيف معتمدة وآمنة على الأطفال والحيوانات الأليفة، ولا تؤثر على الأقمشة أو الأثاث.",
      },
    },
    {
      "@type": "Question",
      name: "هل يوجد ضمان على الخدمة؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، نقدم ضمان جودة على جميع خدماتنا. إن لم تكن راضياً بالكامل عن النتيجة نعيد التنظيف دون أي تكلفة إضافية.",
      },
    },
    {
      "@type": "Question",
      name: "هل توفرون تنظيف كنب وسجاد وستائر؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، نغطي تنظيف الكنب والسجاد والستائر والمجالس والمنازل بالكامل ضمن خدماتنا.",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="font-cairo">{children}</body>
    </html>
  );
}
