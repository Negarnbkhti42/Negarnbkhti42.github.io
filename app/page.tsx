import Image from "next/image";
import Projects from "./components/Projects";
import {
  FaCode,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaLocationDot,
} from "react-icons/fa6";

import educations from "./data/education.json";
import { skills, engineeringSkills } from "./data/skills";

export default function Home() {
  return (
    <>
      <header
        className="relative flex flex-col min-h-0 items-center gap-0 pt-13 pb-10 tablet:min-h-155 tablet:gap-17 tablet:pt-14 tablet:pb-23 desktop:gap-7.5"
        id="top"
      >
        <div className="w-full flex flex-col gap-4 tablet:flex-row tablet:justify-between">
          <div className="relative z-2 tablet:min-w-0">
            <h1 className="m-0 mb-8 text-6xl leading-[0.7] font-medium tracking-tighter tablet:text-hero">
              Hi, I'm{" "}
              <strong className="block font-extrabold text-accent pl-4">
                Negar
              </strong>
            </h1>
            <p className="mt-6 mb-3 text-base leading-normal font-bold">
              Web developer · HCI specialist
            </p>
            <p className="m-0 max-w-140 text-base leading-relaxed text-muted">
              I am passionate about creating usable, impactful, and maintainable
              digital systems through thoughtful problem identification,
              user-centered design, and close team collaboration.
            </p>
            <p className="my-6 flex items-center gap-2.5 text-sm uppercase tracking-widest text-muted">
              <span className="size-2 rounded-full bg-status" /> Available for
              opportunities
            </p>
            <div className="mt-7.5 flex items-center gap-6">
              <a
                className="inline-flex items-center justify-center gap-5 rounded-full bg-foreground py-4 pr-5 pl-6 text-sm font-bold text-surface transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark"
                href="#projects"
              >
                Explore my work{" "}
                <span className="grid size-6.5 place-items-center rounded-full bg-surface text-foreground">
                  ↓
                </span>
              </a>
              <a
                className="flex items-center gap-2 text-sm font-bold"
                href="mailto:negar.nobakhti01@gmail.com"
              >
                <FaEnvelope /> Email me
              </a>
            </div>
          </div>
          <div className="profile-frame relative order-first mx-auto mb-2.5 flex h-[18.75rem] w-[14.375rem] shrink-0 justify-center before:absolute before:bottom-7.5 before:-left-6 before:z-3 before:size-25 before:rounded-full before:border-2 before:border-dashed before:border-accent before:content-[''] tablet:order-none tablet:mx-0 tablet:mb-0 tablet:w-[17.5rem] tablet:h-[23.75rem] tablet:before:-left-6 tablet:before:size-32.5 desktop:w-[20.625rem] desktop:h-[26.875rem]">
            <Image
              src="/Negar_Headshot_nobg.png"
              alt="Portrait of Negar Nobakhti"
              fill
              className="z-2 portrait-shape object-cover object-portrait [filter:saturate(.88)] shadow-xl"
              priority
            />
            <span className="absolute right-2 top-4 z-4 inline-flex items-center gap-2 rounded-md border border-line bg-surface/95 px-3 py-2 font-mono text-xs text-accent-dark shadow-sm">
              <FaCode aria-hidden="true" />
              profile.tsx
            </span>
            <div className="portrait-ring absolute top-9.5 -right-7.5 z-1 rounded-full border border-dashed border-accent-dark opacity-50 tablet:-right-7.5">
              <span className="absolute right-1 top-1/2 size-3 -translate-y-1/2 rounded-full border-2 border-background bg-accent" />
            </div>
            <div className="absolute bottom-3 right-0 z-4 rounded-xl border border-line bg-surface px-4 py-3 shadow-lg tablet:-right-3">
              <p className="m-0 font-mono text-[0.625rem] uppercase tracking-widest text-muted">
                Focus
              </p>
              <p className="mt-1 mb-0 text-sm font-bold text-foreground">
                HCI <span className="text-accent">×</span> Frontend
              </p>
            </div>
          </div>
        </div>
        <div className="w-full mt-4 flex flex-col gap-x-3.5 gap-y-2.5 text-xs text-muted tablet:flex-row tablet:gap-6 [&_span]:flex [&_span]:items-center [&_span]:gap-2 [&_a]:flex [&_a]:items-center [&_a]:gap-2 [&_a:hover]:text-accent [&_a:nth-child(2)]:col-span-full">
          <span>
            <FaLocationDot /> Siegen, Germany
          </span>
          <a href="mailto:negar.nobakhti01@gmail.com">
            <FaEnvelope /> negar.nobakhti01@gmail.com
          </a>
          <a
            href="https://github.com/Negarnbkhti42"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> Negarnbkhti42
          </a>
          <a
            href="https://www.linkedin.com/in/negar-nobakhti"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </header>

      <section
        className="scroll-mt-5 border-t border-line py-18 tablet:py-25"
        id="skills"
      >
        <div className="mb-4 grid section-heading-columns items-end gap-2.5 tablet:gap-0">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
            01 / Toolkit
          </p>
          <h2 className="m-0 text-section tracking-tight">Skills</h2>
        </div>
        <div className="grid skills-columns gap-7">
          <div className="rounded-2xl border border-line bg-surface p-7">
            <h3 className="mt-0 mb-6 text-lg">Languages & Frameworks</h3>
            <div className="grid grid-cols-4 gap-x-2 gap-y-3 tablet:grid-cols-8">
              {skills.map((skill) => (
                <div
                  className="flex min-h-20.5 flex-col items-center justify-center gap-2 rounded-xl transition-[translate,background-color] duration-200 hover:-translate-y-1 hover:bg-accent-soft"
                  key={skill.name}
                  title={skill.name}
                >
                  <span className="text-4xl text-foreground" aria-hidden="true">
                    {skill.icon}
                  </span>
                  <p className="m-0 text-center text-xs text-muted">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-7">
            <h3 className="mt-0 mb-6 text-lg">Engineering</h3>
            <div className="grid grid-cols-1 gap-2.5 tablet:grid-cols-2 desktop:grid-cols-1">
              {engineeringSkills.map((skill) => (
                <div
                  className="flex min-h-12 items-center gap-3 border-b border-line last:border-b-0 odd:border-r-0 odd:pr-0 tablet:odd:border-r tablet:odd:pr-3 desktop:odd:border-r-0 desktop:odd:pr-0"
                  key={skill.name}
                >
                  <span className="grid size-8.5 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    {skill.icon}
                  </span>
                  <p className="m-0 text-sm font-bold">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="page-container scroll-mt-5 border-t border-line py-18 tablet:py-25"
        id="projects"
      >
        <div className="mb-4 grid section-heading-columns items-end gap-2.5 tablet:gap-0">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
            02 / Selected work
          </p>
          <h2 className="m-0 text-section tracking-tight">Featured Projects</h2>
        </div>
        <Projects />
      </section>
    </>
  );
}
