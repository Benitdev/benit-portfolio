import "../globals.css"
import { RootDocument } from "@/components/layout/RootDocument"
export { metadata, viewport } from "@/lib/siteMetadata"

export default function VietnameseBlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="vi">{children}</RootDocument>
}
