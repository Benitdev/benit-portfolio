import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { BackToTop } from "@/components/ui/BackToTop"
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
  title: "Phan Van Thien | Software Engineer",
  description:
    "Portfolio of Phan Van Thien, a Da Nang based Software Engineer building scalable, high-performance web applications with React, Next.js, TypeScript, Golang, and PHP.",
  keywords: [
    "Software Engineer",
    "Developer Portfolio",
    "Next.js",
    "TypeScript",
    "Three.js",
    "React",
  ],
  openGraph: {
    title: "Phan Van Thien - Software Engineer",
    description:
      "Software Engineer focused on production web applications, reusable UI systems, and performance optimization.",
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
        <BackToTop />
        {children}
      </body>
    </html>
  )
}
