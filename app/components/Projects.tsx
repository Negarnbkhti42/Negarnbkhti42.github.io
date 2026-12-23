"use client";

import projects from "@/app/data/projects.json";
import Link from "next/dist/client/link";
import { getSkillIcon } from "@/app/lib/skills";
import { useMemo } from "react";

export interface Project {
  id: string;
  title: string;
  period: string;
  skills: string[];
  summary: string;
  details: string[];
}

export default function Projects() {
  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured),
    [],
  );

  return (
    <div className="grid grid-cols-1 gap-4.5 desktop:grid-cols-2">
      {featuredProjects.map((project) => (
        <Link
          className="grid min-h-57.5 cursor-pointer project-card-columns gap-4.5 rounded-2xl border border-line bg-surface p-5 text-left text-foreground transition-[translate,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-accent-soft hover:shadow-lg tablet:p-6.5"
          key={project.title}
          href={`/projects/${project.id}`}
          aria-label={`View details for ${project.title}`}
        >
          <div
            className="grid size-12 place-items-center rounded-xl bg-accent-soft text-2xl text-accent tablet:size-14.5"
            aria-hidden="true"
          >
            {getSkillIcon(project.skills[0])}
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-wider text-muted">
              {project.period}
            </p>
            <h3 className="mt-0 mb-2.5 text-xl">{project.title}</h3>
            <p className="m-0 text-sm leading-normal text-muted">
              {project.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <span
                  className="rounded-full border border-line px-2.5 py-1.5 text-xs text-muted"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <span
            className="hidden size-7 place-items-center rounded-full border border-line text-accent tablet:grid"
            aria-hidden="true"
          >
            ↗
          </span>
        </Link>
      ))}
    </div>
  );
}
