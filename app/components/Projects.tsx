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
      <div className="grid grid-cols-2 gap-[18px] max-[700px]:grid-cols-1">
        {projects.map((project) => (
          <button
            className="grid min-h-[230px] cursor-pointer grid-cols-[62px_1fr_28px] gap-[18px] rounded-[18px] border border-line bg-white p-[26px] text-left text-foreground transition-[translate,box-shadow,border-color] duration-[220ms] hover:-translate-y-[5px] hover:border-[#bcb1ee] hover:shadow-[0_20px_45px_rgba(85,76,130,.10)] max-[700px]:grid-cols-[52px_1fr] max-[700px]:p-5"
            key={project.title}
            type="button"
            onClick={() => setActive(project)}
            aria-label={`View details for ${project.title}`}
          >
            <div
              className="grid size-[58px] place-items-center rounded-[14px] bg-[#f0edff] text-[28px] text-accent max-[700px]:size-12"
              aria-hidden="true"
            >
              {projectIcon(project)}
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[.08em] text-muted">
                {project.period}
              </p>
              <h3 className="mt-0 mb-[10px] text-xl">{project.title}</h3>
              <p className="m-0 text-[13px] leading-[1.55] text-muted">
                {project.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-[7px]">
                {project.skills.map((skill) => (
                  <span
                    className="rounded-full border border-[#e3e5ed] px-[9px] py-[5px] text-[10px] text-[#626a7b]"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <span
              className="grid size-7 place-items-center rounded-full border border-line text-accent max-[700px]:hidden"
              aria-hidden="true"
            >
              ↗
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[rgba(17,24,39,.48)] p-6 backdrop-blur-[8px]"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <section
            className="relative max-h-[90vh] w-[min(620px,100%)] overflow-y-auto rounded-[22px] bg-white p-[34px] shadow-[0_30px_100px_rgba(17,24,39,.25)] max-[700px]:px-5 max-[700px]:py-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="absolute top-[14px] right-[18px] grid size-9 place-items-center rounded-full border-0 bg-[#f1f2f6] text-[25px] leading-none text-[#555d6d]"
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close project details"
            >
              ×
            </button>
            <div className="flex items-center gap-4 pr-[34px]">
              <div
                className="grid size-[58px] shrink-0 place-items-center rounded-[14px] bg-[#f0edff] text-[28px] text-accent"
                aria-hidden="true"
              >
                {projectIcon(active)}
              </div>
              <div>
                <p className="mb-2 text-[11px] uppercase tracking-[.08em] text-muted">
                  {active.period}
                </p>
                <h2
                  className="m-0 text-[28px] max-[700px]:text-[22px]"
                  id="project-modal-title"
                >
                  {active.title}
                </h2>
              </div>
            </div>
            <p className="mt-6 mb-0 leading-[1.7] text-muted">
              {active.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-[7px]">
              {active.skills.map((skill) => (
                <span
                  className="rounded-full border border-[#e3e5ed] px-[9px] py-[5px] text-[10px] text-[#626a7b]"
                  key={skill}
                >
                  {skill}
                </span>
              ))}
            </div>
            <ul className="mt-6 mb-0 pl-5 leading-[1.75] list-disc text-[#4d5566] [&_li+li]:mt-[7px]">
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
