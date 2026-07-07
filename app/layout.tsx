import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const siteUrl = "https://hlklima.sk"
const siteDescription =
  "HLKlima - Lukáš Haľko poskytuje predaj, montáž a servis klimatizácií, tepelných čerpadiel a rekuperácií pre domácnosti aj firmy na východnom Slovensku."

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  name: "HLKlima - Lukáš Haľko",
  url: siteUrl,
  logo: `${siteUrl}/images/hlklima-logo-large.png`,
  image: [
    `${siteUrl}/images/hlklima-logo-large.png`,
    `${siteUrl}/images/project-1.jpg`,
    `${siteUrl}/images/project-2.jpg`,
    `${siteUrl}/images/project-3.jpg`,
  ],
  description: siteDescription,
  telephone: "+421918098465",
  email: "halko.lukas@gmail.com",
  priceRange: "€€",
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Východné Slovensko",
    },
    {
      "@type": "Country",
      name: "Slovensko",
    },
  ],
  serviceType: [
    "Montáž klimatizácií",
    "Servis klimatizácií",
    "Predaj klimatizácií",
    "Tepelné čerpadlá",
    "Rekuperácie",
    "Projekcia klimatizačných riešení",
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Montáž klimatizácie",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Servis klimatizácie",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Tepelné čerpadlá a rekuperácie",
      },
    },
  ],
  sameAs: ["https://maps.app.goo.gl/uUH9n4opL1XQcfKu5"],
  subjectOf: [
    {
      "@type": "VideoObject",
      name: "Realizácia klimatizácie HLKlima",
      description: "Krátka ukážka práce pri montáži klimatizačného systému.",
      contentUrl: `${siteUrl}/videos/hlklima-realizacia-klimatizacie-1.mp4`,
      thumbnailUrl: `${siteUrl}/images/hlklima-logo-large.png`,
      uploadDate: "2026-07-07",
      inLanguage: "sk-SK",
    },
    {
      "@type": "VideoObject",
      name: "Detail montáže a prevedenia",
      description: "Pohľad na čisté technické spracovanie a dokončenie inštalácie.",
      contentUrl: `${siteUrl}/videos/hlklima-realizacia-klimatizacie-2.mp4`,
      thumbnailUrl: `${siteUrl}/images/hlklima-logo-large.png`,
      uploadDate: "2026-07-07",
      inLanguage: "sk-SK",
    },
    {
      "@type": "VideoObject",
      name: "Ukážka hotovej inštalácie",
      description: "Video z realizácie klimatizácie pre lepšiu predstavu o výsledku.",
      contentUrl: `${siteUrl}/videos/hlklima-realizacia-klimatizacie-3.mp4`,
      thumbnailUrl: `${siteUrl}/images/hlklima-logo-large.png`,
      uploadDate: "2026-07-07",
      inLanguage: "sk-SK",
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HLKlima - klimatizácie, tepelné čerpadlá a rekuperácie",
    template: "%s | HLKlima",
  },
  description: siteDescription,
  keywords: [
    "klimatizácie",
    "montáž klimatizácie",
    "servis klimatizácie",
    "predaj klimatizácie",
    "tepelné čerpadlá",
    "rekuperácie",
    "klimatizácie východné Slovensko",
    "HLKlima",
    "Lukáš Haľko",
    "Samsung klimatizácia",
    "Midea klimatizácia",
  ],
  applicationName: "HLKlima",
  authors: [{ name: "Lukáš Haľko" }],
  creator: "HLKlima",
  publisher: "HLKlima",
  category: "HVAC services",
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: "HLKlima - profesionálne klimatizačné služby",
    description: siteDescription,
    url: "/",
    siteName: "HLKlima",
    locale: "sk_SK",
    type: "website",
    images: [
      {
        url: "/images/hlklima-logo-large.png",
        width: 1247,
        height: 595,
        alt: "HLKlima - klimatizácie, tepelné čerpadlá a rekuperácie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HLKlima - klimatizácie a servis",
    description: siteDescription,
    images: ["/images/hlklima-logo-large.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
  generator: "Next.js",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sk">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  )
}
