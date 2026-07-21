import "../globals.css"
import { RootDocument } from "@/components/layout/RootDocument"
export { metadata, viewport } from "@/lib/siteMetadata"

export default function DefaultLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>
}
