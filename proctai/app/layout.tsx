import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// ─── Fonts ────────────────────────────────────────────────────────────────────

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://www.proctai.in"),
  title: {
    default: "ProctAI — AI-Powered Online Examination & Proctoring Platform",
    template: "%s | ProctAI",
  },
  description:
    "Conduct secure MCQ, Subjective, and Coding Assessments with real-time AI monitoring, automated evaluation, and detailed performance analytics. Built for coaching institutes, colleges, and universities.",
  keywords: [
    "online examination platform",
    "AI proctoring",
    "online exam software",
    "automated evaluation",
    "coding assessment platform",
    "bulk question import",
    "proctoring software India",
    "exam management system",
    "MCQ test platform",
    "analytics dashboard",
  ],
  authors: [{ name: "ProctAI", url: "https://www.proctai.in" }],
  creator: "ProctAI",
  publisher: "ProctAI",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.proctai.in",
    siteName: "ProctAI",
    title: "ProctAI — AI-Powered Online Examination & Proctoring Platform",
    description:
      "Conduct secure online assessments with real-time AI monitoring, automated evaluation, and deep analytics. Trusted by coaching institutes and universities.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ProctAI — AI-Powered Online Examination Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProctAI — AI-Powered Online Examination & Proctoring Platform",
    description:
      "Conduct secure online assessments with real-time AI monitoring, automated evaluation, and deep analytics.",
    images: ["/og-image.png"],
    creator: "@proctai",
  },
  alternates: {
    canonical: "https://www.proctai.in",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    title: "ProctAI",
    statusBarStyle: "default",
    capable: true,
  },
  category: "technology",
};

// ─── Viewport ─────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E3A8A",
};

// ─── Structured Data (SoftwareApplication) ────────────────────────────────────

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ProctAI",
  applicationCategory: "EducationalApplication",
  description:
    "AI-powered online examination and proctoring platform for coaching institutes, colleges, and universities.",
  url: "https://www.proctai.in",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  creator: {
    "@type": "Organization",
    name: "ProctAI",
    url: "https://www.proctai.in",
    email: "adminproctai@gmail.com",
  },
  featureList: [
    "AI Proctoring",
    "MCQ Assessments",
    "Subjective Assessments",
    "Coding Assessments",
    "Bulk Question Import",
    "Automated Evaluation",
    "Analytics Dashboard",
    "Violation Detection",
  ],
};

// ─── Analytics IDs ────────────────────────────────────────────────────────────
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#FAFAF8] text-[#0F172A]">
        {children}

        {/* Google Analytics 4 */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {/* Microsoft Clarity */}
        {CLARITY_ID && (
          <Script id="clarity-init" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${CLARITY_ID}");
            `}
          </Script>
        )}
      </body>
    </html>
  );
}
