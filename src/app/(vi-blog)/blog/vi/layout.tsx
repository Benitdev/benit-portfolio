import "../../../(default)/blog/blog.css"
import type { ReactNode } from "react"
import { RootProvider } from "fumadocs-ui/provider/next"

export default function VietnameseBlogLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <RootProvider theme={{ enabled: false }} search={{ enabled: false }}>
      <div className="dark min-h-screen bg-fd-background text-fd-foreground">
        {children}
      </div>
    </RootProvider>
  )
}
