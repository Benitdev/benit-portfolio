import { About } from "@/components/sections/About";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { SkillsSystems } from "@/components/sections/SkillsSystems";
import { TechStack } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_18%_20%,rgba(59,130,246,0.12),transparent_30%),radial-gradient(circle_at_78%_8%,rgba(217,70,239,0.11),transparent_26%),linear-gradient(180deg,#020617,#030712_42%,#05040b)]" />
      <div className="pointer-events-none fixed inset-0 z-0 grid-overlay opacity-35" />
      <div className="relative z-10">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <BlogPreview />
        <SkillsSystems />
        <Experience />
        <Contact />
      </div>
    </main>
  );
}
