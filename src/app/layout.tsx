import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { BackToTop } from "@/components/ui/BackToTop"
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
        className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className} antialiased`}
      >
        <SmoothScroll />
        <BackToTop />
        {children}
      </body>
    </html>
  )
}
