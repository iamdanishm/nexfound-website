import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./(site)/globals.css";
import { Toaster } from "react-hot-toast";
import BackgroundCanvas from "./_components/background-canvas";
import ServiceWorkerRegister from "./_components/sw-register";

// Text constants for metadata
const METADATA_TEXTS = {
  TITLE_DEFAULT: "Nexfound | Custom Apps & Software for Non-Technical Founders",
  TITLE_TEMPLATE: "%s | Nexfound",
  DESCRIPTION:
    "Turn your idea into a real app and own everything from Day 1. Projects start from ₹45,000, paid in milestones.",
  KEYWORDS: [
    "Nexfound",
    "nexfound",
    "nexfound.in",
    "nexfoundco",
    "Nexfoundco",
    "MVP development",
    "web vs mobile first",
    "product scoping",
    "digital product development",
    "custom software development",
    "codebase rescue",
    "startup MVP",
    "founder technical partner",
  ],
  APPLICATION_NAME: "Nexfound",
  CATEGORY: "Technology Services",
  METADATA_BASE_URL: "https://nexfound.in",
  ALTERNATES_CANONICAL: "https://nexfound.in",
  OG_TITLE: "Nexfound | Custom Apps & Software for Non-Technical Founders",
  OG_DESCRIPTION:
    "Turn your idea into a real app and own everything from Day 1. Projects start from ₹45,000, paid in milestones.",
  OG_TYPE: "website",
  OG_LOCALE: "en_US",
  OG_COUNTRY_NAME: "India",
  OG_EMAILS: ["hello@nexfound.in"],
  OG_IMAGES: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Nexfound - Custom Apps & Software for Non-Technical Founders",
    },
  ],
  TWITTER_CARD: "summary_large_image",
  TWITTER_TITLE: "Nexfound | Custom Apps & Software for Non-Technical Founders",
  TWITTER_DESCRIPTION:
    "Turn your idea into a real app and own everything from Day 1. Projects start from ₹45,000, paid in milestones.",
  ICONS: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  REFERRER: "origin-when-cross-origin",
} as const;

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: METADATA_TEXTS.TITLE_DEFAULT,
    template: METADATA_TEXTS.TITLE_TEMPLATE,
  },
  description: METADATA_TEXTS.DESCRIPTION,
  keywords: METADATA_TEXTS.KEYWORDS as unknown as string[],
  applicationName: METADATA_TEXTS.APPLICATION_NAME,
  category: METADATA_TEXTS.CATEGORY,
  metadataBase: new URL(METADATA_TEXTS.METADATA_BASE_URL),
  alternates: {
    canonical: METADATA_TEXTS.ALTERNATES_CANONICAL,
    languages: {
      "en-US": METADATA_TEXTS.ALTERNATES_CANONICAL,
    },
  },
  openGraph: {
    siteName: METADATA_TEXTS.APPLICATION_NAME,
    title: METADATA_TEXTS.OG_TITLE,
    description: METADATA_TEXTS.OG_DESCRIPTION,
    type: METADATA_TEXTS.OG_TYPE,
    locale: METADATA_TEXTS.OG_LOCALE,
    url: METADATA_TEXTS.METADATA_BASE_URL,
    countryName: METADATA_TEXTS.OG_COUNTRY_NAME,
    emails: METADATA_TEXTS.OG_EMAILS as unknown as string[],
    images: METADATA_TEXTS.OG_IMAGES as unknown as {
      url: string;
      width: number;
      height: number;
      alt: string;
    }[],
  },
  twitter: {
    card: METADATA_TEXTS.TWITTER_CARD,
    title: METADATA_TEXTS.TWITTER_TITLE,
    description: METADATA_TEXTS.TWITTER_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: METADATA_TEXTS.ICONS,
  referrer: METADATA_TEXTS.REFERRER,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://nexfound.in/#website",
      "url": "https://nexfound.in",
      "name": "Nexfound",
      "description":
        "Nexfound builds custom apps and software for non-technical founders and startups, starting from ₹45,000, paid in milestones with Day-1 code and account ownership.",
      "publisher": {
        "@id": "https://nexfound.in/#organization",
      },
      "inLanguage": "en-US",
    },
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://nexfound.in/#organization",
      "name": "Nexfound",
      "alternateName": ["Nexfound Studio", "Nexfound Technologies"],
      "url": "https://nexfound.in",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://nexfound.in/#logo",
        "url": "https://nexfound.in/apple-touch-icon.png",
        "caption": "Nexfound",
      },
      "image": "https://nexfound.in/og-image.jpg",
      "description":
        "Nexfound builds custom apps and software for non-technical founders and startups, starting from ₹45,000, paid in milestones with Day-1 code and account ownership.",
      "email": "hello@nexfound.in",
      "priceRange": "₹45,000 - ₹3,35,000+",
      "currenciesAccepted": "INR",
      "paymentAccepted": "UPI, Credit Card, Bank Transfer, Stripe",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN",
      },
      "areaServed": {
        "@type": "Country",
        "name": "India",
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Custom Apps & Software Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Focused Business Tool",
              "description":
                "Single-workflow web tools, booking portals, and internal dashboards built in your own accounts from Day 1.",
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "price": "45000",
              "priceCurrency": "INR",
            },
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Customer Web App / Subscription",
              "description":
                "Custom web applications with user accounts, dashboards, and recurring or one-time payments.",
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "price": "75000",
              "priceCurrency": "INR",
            },
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mobile App (iOS & Android)",
              "description":
                "Native iOS and Android mobile apps built for Apple App Store and Google Play Store.",
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "price": "95000",
              "priceCurrency": "INR",
            },
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Multi-Role Platform / Marketplace",
              "description":
                "Two-sided marketplaces and multi-role platforms scoped by screen count and integrations.",
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "price": "125000",
              "priceCurrency": "INR",
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>
      <body className="m-0 p-0 relative min-h-screen bg-[#000000] text-[#F5F5F7] font-sans antialiased overflow-x-hidden selection:bg-white/20 selection:text-white">
        <BackgroundCanvas />

        <ServiceWorkerRegister />
        <Toaster
          position="top-right"
          toastOptions={{
            success: {
              duration: 5000,
              style: {
                background: "rgba(10, 10, 12, 0.96)",
                color: "#F5F5F7",
                padding: "16px 22px",
                borderRadius: "14px",
                fontSize: "14px",
                fontWeight: "600",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8), 0 0 24px rgba(255, 255, 255, 0.08)",
              },
              iconTheme: {
                primary: "#10B981",
                secondary: "#030305",
              },
            },
            error: {
              duration: 5000,
              style: {
                background:
                  "linear-gradient(135deg, rgba(30, 15, 15, 0.95) 0%, rgba(15, 8, 8, 0.98) 100%)",
                color: "#ffc9c9",
                padding: "16px 22px",
                borderRadius: "14px",
                fontSize: "14px",
                fontWeight: "600",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(239, 68, 68, 0.35)",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
              },
              iconTheme: {
                primary: "#ef4444",
                secondary: "#ffffff",
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
