import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
