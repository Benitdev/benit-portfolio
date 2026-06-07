import { About } from "@/components/sections/About";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { ProofBand } from "@/components/sections/ProofBand";
import { SkillsSystems } from "@/components/sections/SkillsSystems";
import { TechStack } from "@/components/sections/TechStack";
import { Footer } from "@/components/ui/Footer";
import { Nav } from "@/components/ui/Nav";
import { getFeaturedPosts } from "@/lib/blog";

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);

  return (
    <main className="relative min-h-screen bg-ink text-zinc-100">
      <div className="pointer-events-none fixed inset-0 z-0 page-mesh" />
      <Nav />
      <div className="relative z-10">
        <Hero />
        <ProofBand />
        <About />
        <Projects />
        <TechStack />
        <SkillsSystems />
        <Experience />
        <BlogPreview posts={featuredPosts} />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
