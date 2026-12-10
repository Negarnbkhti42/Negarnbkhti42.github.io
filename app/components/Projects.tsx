"use client";

import { useEffect, useState } from "react";
import {
  SiElasticsearch,
  SiJavascript,
  SiKotlin,
  SiPython,
} from "react-icons/si";
import projects from "../data/projects.json";

export interface Project {
  title: string;
  period: string;
  skills: string[];
  summary: string;
  details: string[];
}

function projectIcon(project: Project) {
  if (project.title.includes("Book")) return <SiKotlin />;
  if (project.title.includes("Personal")) return <SiPython />;
  if (project.title.includes("Health")) return <SiElasticsearch />;
  return <SiJavascript />;
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    if (!active) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4.5 max-mobile:grid-cols-1">
        {projects.map((project) => (
          <button
            className="grid min-h-57.5 cursor-pointer project-card-columns gap-4.5 rounded-2xl border border-line bg-white p-6.5 text-left text-foreground transition-[translate,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#bcb1ee] hover:shadow-lg max-mobile:p-5"
            key={project.title}
            type="button"
            onClick={() => setActive(project)}
            aria-label={`View details for ${project.title}`}
          >
            <div
              className="grid size-14.5 place-items-center rounded-xl bg-[#f0edff] text-2xl text-accent max-mobile:size-12"
              aria-hidden="true"
            >
              {projectIcon(project)}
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
                    className="rounded-full border border-[#e3e5ed] px-2.5 py-1.5 text-xs text-[#626a7b]"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <span
              className="grid size-7 place-items-center rounded-full border border-line text-accent max-mobile:hidden"
              aria-hidden="true"
            >
              ↗
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[rgba(17,24,39,.48)] p-6 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <section
            className="relative modal-frame overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl max-mobile:px-5 max-mobile:py-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="absolute top-3.5 right-4.5 grid size-9 place-items-center rounded-full border-0 bg-[#f1f2f6] text-2xl leading-none text-[#555d6d]"
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close project details"
            >
              ×
            </button>
            <div className="flex items-center gap-4 pr-8.5">
              <div
                className="grid size-14.5 shrink-0 place-items-center rounded-xl bg-[#f0edff] text-2xl text-accent"
                aria-hidden="true"
              >
                {projectIcon(active)}
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-muted">
                  {active.period}
                </p>
                <h2
                  className="m-0 text-2xl max-mobile:text-xl"
                  id="project-modal-title"
                >
                  {active.title}
                </h2>
              </div>
            </div>
            <p className="mt-6 mb-0 leading-relaxed text-muted">
              {active.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {active.skills.map((skill) => (
                <span
                  className="rounded-full border border-[#e3e5ed] px-2.5 py-1.5 text-xs text-[#626a7b]"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>
            <ul className="mt-6 mb-0 pl-5 leading-relaxed list-disc text-[#4d5566] [&_li+li]:mt-2">
              {active.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </>
  );
}
