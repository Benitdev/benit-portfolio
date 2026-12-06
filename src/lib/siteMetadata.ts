import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Phan Van Thien | Frontend & Full-stack Software Engineer",
  description:
    "Da Nang-based engineer building fast React and Next.js interfaces, real-time WebGL, native Rust/GPUI desktop tools like BenCode, and full-stack features with TypeScript and Golang.",
  keywords: [
    "Phan Van Thien",
    "BenCode",
    "Frontend Engineer",
    "Full-stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "WebGL",
    "Rust",
    "GPUI",
    "Golang",
    "Web Performance",
  ],
  openGraph: {
    title: "Phan Van Thien | Frontend & Full-stack Software Engineer",
    description:
      "Creator of BenCode (Rust & GPUI), production interfaces, real-time WebGL, shared design systems, and performance improvements with measurable results.",
    type: "website",
  },
  manifest: "/manifest.webmanifest",
}

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
}
