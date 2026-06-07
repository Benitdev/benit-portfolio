import type { Metadata, Viewport } from "next"
// Use Vercel's self-hosted Geist (full glyph coverage, incl. Vietnamese) instead
// of next/font/google, whose Geist entry omits the `vietnamese` subset.
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { BackToTop } from "@/components/ui/BackToTop"
import { SmoothScroll } from "@/components/ui/SmoothScroll"
import { LanguageProvider } from "@/i18n/LanguageProvider"
import "./globals.css"

export const metadata: Metadata = {
  title: "Phan Van Thien | Frontend & Full-stack Software Engineer",
  description:
    "Da Nang-based engineer building fast React and Next.js interfaces, real-time WebGL, and full-stack features with React, TypeScript, Three.js, and Golang. Design systems, performance work, and enterprise delivery.",
  keywords: [
    "Phan Van Thien",
    "Frontend Engineer",
    "Full-stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "WebGL",
    "Golang",
    "Web Performance",
  ],
  openGraph: {
    title: "Phan Van Thien | Frontend & Full-stack Software Engineer",
    description:
      "Production interfaces, real-time WebGL, shared design systems, and performance improvements with measurable results.",
    type: "website",
  },
  manifest: "/manifest.webmanifest",
}

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <SmoothScroll />
          <BackToTop />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
