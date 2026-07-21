"use client";

import { projects } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const { dict } = useLanguage();
  const t = dict.projects;
  const items = projects.map((meta, index) => ({ ...t.items[index], ...meta }));
  const [featured, ...rest] = items;

  return (
    <section id="projects" className="section-shell border-y border-white/[0.05] bg-ink-soft/55">
      <div className="section-inner max-w-7xl">
        <SectionHeading title={t.title} copy={t.subhead} />

        <div className="grid gap-8">
          <ProjectCard project={featured} index={0} featured />
          <div className="border-y border-white/[0.09]">
            {rest.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
