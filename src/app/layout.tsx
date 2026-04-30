import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { CursorGlow } from "@/components/ui/CursorGlow"
import { SmoothScroll } from "@/components/ui/SmoothScroll"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Software Engineer Portfolio | High-Performance Digital Systems",
  description:
    "A cyberpunk developer portfolio for a software engineer building high-performance web systems, immersive interfaces, and production-grade platforms.",
  keywords: [
    "Software Engineer",
    "Developer Portfolio",
    "Next.js",
    "TypeScript",
    "Three.js",
    "React",
  ],
  openGraph: {
    title: "Software Engineer crafting high-performance digital systems",
    description:
      "High-end cyberpunk portfolio built with Next.js, Motion, Tailwind CSS, and Three.js.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#030712",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className}`}>
        <SmoothScroll />
        <CursorGlow />
        {children}
      </body>
    </html>
  )
}
