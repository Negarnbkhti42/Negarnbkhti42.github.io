import Image from "next/image";
import Projects from "./components/Projects";
import {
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
        className="relative page-container grid min-h-155 hero-columns items-center gap-17 py-14 pb-23 max-tablet:gap-7.5 max-mobile:min-h-0 max-mobile:gap-0 max-mobile:pt-13 max-mobile:pb-27.5"
        id="top"
      >
        <div className="relative z-2">
          <p className="mb-6 flex items-center gap-2.5 text-sm uppercase tracking-widest text-muted">
            <span className="size-2 rounded-full bg-[#6bcf91]" /> Available for
            opportunities
          </p>
          <h1 className="m-0 text-hero leading-none font-medium tracking-tighter max-mobile:text-6xl">
            Negar{" "}
            <strong className="block font-extrabold text-accent">
              Nobakhti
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
          <div className="mt-7.5 flex items-center gap-6">
            <a
              className="inline-flex items-center justify-center gap-5 rounded-full bg-foreground py-4 pr-5 pl-6 text-sm font-bold text-white transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark"
              href="#projects"
            >
              Explore my work{" "}
              <span className="grid size-6.5 place-items-center rounded-full bg-white text-foreground">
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
        <div className="profile-frame relative flex justify-center before:absolute before:bottom-7.5 before:left-6 before:z-3 before:size-32.5 before:rounded-full before:bg-[#dcd4ff] before:mix-blend-multiply before:content-[''] max-mobile:order-first max-mobile:mx-auto max-mobile:mb-2.5 max-mobile:before:left-5 max-mobile:before:size-25">
          <Image
            src="/Negar_Headshot_nobg.png"
            alt="Portrait of Negar Nobakhti"
            fill
            className="z-2 portrait-shape object-cover object-portrait [filter:saturate(.88)] shadow-xl"
            priority
          />
          <div className="portrait-ring absolute top-9.5 right-4.5 z-1 rounded-full border border-[#bbb4dd] max-mobile:top-9.5 max-mobile:right-7.5" />
        </div>
        <div className="absolute bottom-9 left-0 flex gap-6 text-xs text-muted max-mobile:bottom-6 max-mobile:grid max-mobile:w-full max-mobile:grid-cols-2 max-mobile:gap-x-3.5 max-mobile:gap-y-2.5 [&_span]:flex [&_span]:items-center [&_span]:gap-2 [&_a]:flex [&_a]:items-center [&_a]:gap-2 [&_a:hover]:text-accent [&_a:nth-child(2)]:max-mobile:col-span-full">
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
        className="page-container scroll-mt-5 border-t border-line py-25 max-mobile:py-18"
        id="skills"
      >
        <div className="mb-12 grid section-heading-columns items-end max-mobile:mb-8 max-mobile:gap-2.5">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
            02 / Toolkit
          </p>
          <h2 className="m-0 text-section tracking-tight">Skills</h2>
        </div>
        <div className="grid skills-columns gap-7">
          <div className="rounded-2xl border border-line bg-white p-7">
            <h3 className="mt-0 mb-6 text-lg">Languages & Frameworks</h3>
            <div className="grid grid-cols-8 gap-x-2 gap-y-3 max-mobile:grid-cols-4">
              {skills.map((skill) => (
                <div
                  className="flex min-h-20.5 flex-col items-center justify-center gap-2 rounded-xl transition-[translate,background-color] duration-200 hover:-translate-y-1 hover:bg-[#f4f1ff]"
                  key={skill.name}
                  title={skill.name}
                >
                  <span className="text-4xl text-[#30384a]" aria-hidden="true">
                    {skill.icon}
                  </span>
                  <p className="m-0 text-center text-xs text-muted">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-7">
            <h3 className="mt-0 mb-6 text-lg">Engineering</h3>
            <div className="grid gap-2.5 max-tablet:grid-cols-2 max-mobile:grid-cols-1">
              {engineeringSkills.map((skill) => (
                <div
                  className="flex min-h-12 items-center gap-3 border-b border-[#edf0f5] last:border-b-0 max-tablet:odd:border-r max-tablet:odd:pr-3 max-mobile:odd:border-r-0 max-mobile:odd:pr-0"
                  key={skill.name}
                >
                  <span className="grid size-8.5 shrink-0 place-items-center rounded-lg bg-[#f1effd] text-accent">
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
        className="page-container scroll-mt-5 border-t border-line py-25 max-mobile:py-18"
        id="projects"
      >
        <div className="mb-12 grid section-heading-columns items-end max-mobile:mb-8 max-mobile:gap-2.5">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
            03 / Selected work
          </p>
          <h2 className="m-0 text-section tracking-tight">Projects</h2>
        </div>
        <Projects />
      </section>

      <section className="page-container border-t border-line py-25 max-mobile:py-18">
        <div className="mb-12 grid section-heading-columns items-end max-mobile:mb-8 max-mobile:gap-2.5">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
            04 / Education
          </p>
          <h2 className="m-0 text-section tracking-tight">Learning</h2>
        </div>
        <div className="grid grid-cols-2 gap-4.5 max-mobile:grid-cols-1">
          {educations.map((edu) => (
            <article
              className="rounded-2xl border border-line bg-white p-7"
              key={`${edu.company}-${edu.startDate}`}
            >
              <p className="mb-2 text-xs uppercase tracking-wider text-muted">
                {edu.startDate} - {edu.endDate || "Present"}
              </p>
              <h3 className="mt-0 mb-2 text-xl">{edu.title}</h3>
              <p className="m-0 text-muted">{edu.company}</p>
              {edu.company.includes("Siegen") && (
                <span className="mt-4.5 block border-t border-[#edf0f5] pt-4.5 text-sm leading-normal text-[#626a7b]">
                  GPA: 1.3 · Qualitative analysis, CSCW/CSCL, UX design
                </span>
              )}
              {edu.company.includes("Sharif") && (
                <span className="mt-4.5 block border-t border-[#edf0f5] pt-4.5 text-sm leading-normal text-[#626a7b]">
                  GPA: 2.4 · Algorithms, software engineering, AI, mobile
                  programming
                </span>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
