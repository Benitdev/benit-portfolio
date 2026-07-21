import { About } from "@/components/sections/About";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { ProofBand } from "@/components/sections/ProofBand";
import { SkillsSystems } from "@/components/sections/SkillsSystems";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/ui/Footer";
import { Nav } from "@/components/ui/Nav";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { getFeaturedPosts } from "@/lib/blog";

export default function Home() {
  const featuredPosts = {
    en: getFeaturedPosts(3, "en"),
    vi: getFeaturedPosts(3, "vi"),
  };

  return (
    <main className="relative min-h-screen bg-ink text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#1a1206] focus:shadow-lg"
      >
        Skip to content
      </a>
      <div className="pointer-events-none fixed inset-0 z-0 page-mesh" />
      <Nav />
      <ScrollProgress />
      <div id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <ProofBand />
        <About />
        <Projects />
        <TechStack />
        <SkillsSystems />
        <Experience />
        <Testimonials />
        <BlogPreview posts={featuredPosts} />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
