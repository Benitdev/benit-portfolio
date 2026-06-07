"use client";

import { projects } from "@/data/portfolio";
import { projectsCopy } from "@/data/copy";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section-shell border-y border-white/[0.05] bg-ink-soft/55">
      <div className="section-inner max-w-7xl">
        <SectionHeading title={projectsCopy.title} copy={projectsCopy.subhead} />

        <div className="grid gap-5">
          <ProjectCard project={featured} index={0} featured />
          <div className="grid gap-5 lg:grid-cols-3">
            {rest.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
