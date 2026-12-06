import type { ReactNode } from "react"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { BackToTop } from "@/components/ui/BackToTop"
import { LanguageProvider } from "@/i18n/LanguageProvider"

type RootDocumentProps = {
  lang: "en" | "vi"
  children: ReactNode
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

// Rich Person schema so search engines can build a knowledge panel for the name.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Phan Van Thien",
  jobTitle: "Frontend & Full-stack Software Engineer",
  url: siteUrl,
  image: `${siteUrl}/images/avatar-gold-tech.webp`,
  email: "benitdev@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Da Nang",
    addressCountry: "VN",
  },
  worksFor: { "@type": "Organization", name: "KOZOCOM" },
  sameAs: ["https://github.com/benitdev"],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "WebGL",
    "Rust",
    "GPUI",
    "Golang",
    "Web Performance",
    "Design Systems",
  ],
}

export function RootDocument({ lang, children }: RootDocumentProps) {
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <LanguageProvider>
          <BackToTop />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
