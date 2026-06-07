import "./blog.css";
import type { ReactNode } from "react";
import { RootProvider } from "fumadocs-ui/provider/next";

// Fumadocs UI is scoped to /blog. The portfolio's own design system lives in the
// root layout and is untouched. We lock the theme to dark (no toggle) and skip
// the search provider since the blog filters client-side.
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }} search={{ enabled: false }}>
      <div className="dark min-h-screen bg-fd-background text-fd-foreground">
        {children}
      </div>
    </RootProvider>
  );
}
