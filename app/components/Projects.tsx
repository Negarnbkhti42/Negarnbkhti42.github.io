"use client";

import { useEffect, useState } from "react";
import {
  SiElasticsearch,
  SiJavascript,
  SiKotlin,
  SiPython,
} from "react-icons/si";

export interface Project {
  title: string;
  period: string;
  skills: string[];
  summary: string;
  details: string[];
}

const projects: Project[] = [
  {
    title: "Book Commerce & Library App",
    period: "Oct 2021 - Mar 2022",
    skills: ["Kotlin", "Mobile programming"],
    summary: "An Android application for browsing and managing book commerce and library activities.",
    details: [
      "Designed and built an Android mobile application using Kotlin.",
      "Applied mobile programming principles and Android development patterns in a complete hands-on project.",
    ],
  },
  {
    title: "Personal Info Masking",
    period: "Feb 2022 - Apr 2023",
    skills: ["Python", "Numpy", "Pandas", "NLTK", "NLP"],
    summary: "NLP tooling that identifies and masks sensitive personal information in Persian text.",
    details: [
      "Built a program that extracts names, addresses, and phone numbers from text and masks personal information.",
      "Refined and optimized Persian named-entity recognition libraries to improve recognition results.",
    ],
  },
  {
    title: "Health Information Search Engine",
    period: "Apr 2022 - Jun 2022",
    skills: ["Python", "Scikit-learn", "NLTK", "Elasticsearch"],
    summary: "A medical information search engine combining classification, clustering, and a web interface.",
    details: [
      "Created a query search engine over a medical database using classification and clustering methods.",
      "Compared boolean, TF-IDF, pre-trained transformer, and embedding-based retrieval methods.",
      "Built a web-based interface for searching and exploring results.",
    ],
  },
  {
    title: "Sharif University Education System",
    period: "Mar 2023 - Sep 2023",
    skills: ["JavaScript", "PHP", "UX research", "UX design"],
    summary: "A research-led redesign of the student-facing education system at Sharif University.",
    details: [
      "Conducted research to optimize the educational system and improve the student experience.",
      "Analyzed student feedback, interviews, and surveys to identify stakeholder pain points.",
      "Presented the redesigned interface and research findings to faculty with a clear impact rationale.",
    ],
  },
];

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
      <div className="project-grid">
        {projects.map((project) => (
          <button
            className="project-card"
            key={project.title}
            type="button"
            onClick={() => setActive(project)}
            aria-label={`View details for ${project.title}`}
          >
            <div className="project-icon" aria-hidden="true">
              {projectIcon(project)}
            </div>
            <div className="project-card-copy">
              <p className="project-period">{project.period}</p>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <div className="skill-tags">
                {project.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
            <span className="project-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <section
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close project details"
            >
              ×
            </button>
            <div className="modal-heading">
              <div className="project-icon modal-icon" aria-hidden="true">
                {projectIcon(active)}
              </div>
              <div>
                <p className="project-period">{active.period}</p>
                <h2 id="project-modal-title">{active.title}</h2>
              </div>
            </div>
            <p className="modal-summary">{active.summary}</p>
            <div className="skill-tags modal-tags">
              {active.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <ul className="modal-details">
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
