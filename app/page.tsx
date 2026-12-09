import Image from "next/image";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import {
  SiAngular,
  SiCss,
  SiDjango,
  SiDart,
  SiFlutter,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiPython,
  SiReact,
  SiRedux,
  SiTypescript,
  SiGit,
  SiJest,
  SiCplusplus,
  SiMysql,
  SiTailwindcss,
} from "react-icons/si";
import {
  FaPuzzlePiece,
  FaUsers,
  FaRobot,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaLocationDot,
  FaJava,
} from "react-icons/fa6";

import { FaLongArrowAltDown } from "react-icons/fa";

import educations from "./data/education.json";
import experiences from "./data/experiences.json";

export default function Home() {
  const skills = [
    { name: "HTML", icon: <SiHtml5 /> },
    { name: "CSS", icon: <SiCss /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "Dart", icon: <SiDart /> },
    { name: "Java", icon: <FaJava /> },
    { name: "Kotlin", icon: <SiKotlin /> },
    { name: "C/C++", icon: <SiCplusplus /> },
    { name: "Python", icon: <SiPython /> },
    { name: "SQL", icon: <SiMysql /> },
    { name: "React", icon: <SiReact /> },
    { name: "Angular", icon: <SiAngular /> },
    { name: "Redux", icon: <SiRedux /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Web Components", icon: <FaPuzzlePiece /> },
    { name: "Django", icon: <SiDjango /> },
    { name: "Flutter", icon: <SiFlutter /> },
  ];

  const engineeringSkills = [
    { name: "Git", icon: <SiGit /> },
    { name: "GitHub", icon: <SiGithub /> },
    { name: "Scrum", icon: <FaUsers /> },
    { name: "Unit testing", icon: <SiJest /> },
    { name: "AI-assisted work", icon: <FaRobot /> },
  ];

  return (
    <div className="w-full overflow-hidden">
      <nav
        className="mx-auto flex h-[76px] w-[min(1120px,calc(100%-48px))] items-center justify-between border-b border-line max-[700px]:w-[calc(100%-32px)]"
        aria-label="Primary navigation"
      >
        <a
          className="grid size-[38px] place-items-center rounded-full border-2 border-foreground text-[13px] font-extrabold"
          href="#top"
        >
          NN
        </a>
        <div className="flex gap-8 text-sm text-[#4b5565] [&_a:hover]:text-accent max-[700px]:hidden">
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
        <a
          className="rounded-full border border-foreground px-[18px] py-[10px] text-[13px] font-bold transition-colors hover:bg-foreground hover:text-white max-[700px]:px-3 max-[700px]:py-2"
          href="mailto:negar.nobakhti01@gmail.com"
        >
          Let&apos;s talk
        </a>
      </nav>

      <header
        className="relative mx-auto grid min-h-[620px] w-[min(1120px,calc(100%-48px))] grid-cols-[1fr_390px] items-center gap-[68px] py-14 pb-[92px] max-[900px]:grid-cols-[1fr_300px] max-[900px]:gap-[30px] max-[700px]:min-h-0 max-[700px]:w-[calc(100%-32px)] max-[700px]:grid-cols-1 max-[700px]:gap-0 max-[700px]:pt-[52px] max-[700px]:pb-[110px]"
        id="top"
      >
        <div className="relative z-[2]">
          <p className="mb-6 flex items-center gap-[9px] text-[13px] uppercase tracking-[.12em] text-muted">
            <span className="size-2 rounded-full bg-[#6bcf91]" /> Available for
            opportunities
          </p>
          <h1 className="m-0 text-[clamp(58px,7vw,92px)] leading-[.92] font-medium tracking-[-.07em] max-[700px]:text-[58px]">
            Negar{" "}
            <strong className="block font-extrabold text-accent">
              Nobakhti
            </strong>
          </h1>
          <p className="mt-6 mb-3 text-[17px] leading-[1.5] font-bold">
            Human-Computer Interaction · Software Engineering
          </p>
          <p className="m-0 max-w-[560px] text-base leading-[1.75] text-muted">
            I create usable, impactful, and maintainable digital systems through
            thoughtful problem identification, user-centered design, and close
            collaboration.
          </p>
          <div className="mt-[30px] flex items-center gap-6">
            <a
              className="inline-flex items-center justify-center gap-5 rounded-full bg-foreground py-[15px] pr-5 pl-6 text-sm font-bold text-white transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark"
              href="#projects"
            >
              Explore my work{" "}
              <span className="grid size-[26px] place-items-center rounded-full bg-white text-foreground">
                <FaLongArrowAltDown size={14} />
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
        <div className="relative flex justify-center before:absolute before:bottom-[30px] before:left-[-24px] before:z-[3] before:size-[130px] before:rounded-full before:bg-secondary-light before:mix-blend-multiply before:content-[''] max-[700px]:order-first max-[700px]:mx-auto max-[700px]:mb-[10px] max-[700px]:before:left-[-20px] max-[700px]:before:size-[100px]">
          <Image
            src="/Negar_Headshot_nobg.png"
            alt="Portrait of Negar Nobakhti"
            width={300}
            height={400}
            className="relative z-[2] h-[430px] w-[330px] rounded-[48%_48%_18px_18px] object-cover object-[center_18%] [filter:saturate(.88)] shadow-[0_30px_70px_rgba(64,68,99,.14)] max-[900px]:h-[380px] max-[900px]:w-[280px] max-[700px]:h-[300px] max-[700px]:w-[230px]"
            priority
          />
          <div className="absolute top-[38px] right-[-18px] z-[1] size-[350px] rounded-full border border-line max-[900px]:size-[300px] max-[700px]:top-[38px] max-[700px]:right-[-30px] max-[700px]:size-[250px]" />
        </div>
        <div className="absolute bottom-9 left-0 flex gap-6 text-xs text-muted max-[700px]:bottom-6 max-[700px]:grid max-[700px]:w-full max-[700px]:grid-cols-2 max-[700px]:gap-x-[14px] max-[700px]:gap-y-[10px] [&_span]:flex [&_span]:items-center [&_span]:gap-[7px] [&_a]:flex [&_a]:items-center [&_a]:gap-[7px] [&_a:hover]:text-accent [&_a:nth-child(2)]:max-[700px]:col-span-full">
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
        className="mx-auto w-[min(1120px,calc(100%-48px))] scroll-mt-5 border-t border-line py-[100px] max-[700px]:w-[calc(100%-32px)] max-[700px]:py-[72px]"
        id="experience"
      >
        <div className="mb-12 grid grid-cols-[180px_1fr] items-end max-[700px]:mb-8 max-[700px]:grid-cols-1 max-[700px]:gap-[10px]">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.12em] text-accent">
            01 / Career
          </p>
          <h2 className="m-0 text-[clamp(42px,5vw,64px)] tracking-[-.05em]">
            Experience
          </h2>
        </div>
        <div className="relative">
          {experiences.map((experience) => (
            <Experience
              key={`${experience.company}-${experience.startDate}-${experience.title}`}
              {...experience}
            />
          ))}
        </div>
      </section>

      <section
        className="mx-auto w-[min(1120px,calc(100%-48px))] scroll-mt-5 border-t border-line py-[100px] max-[700px]:w-[calc(100%-32px)] max-[700px]:py-[72px]"
        id="skills"
      >
        <div className="mb-12 grid grid-cols-[180px_1fr] items-end max-[700px]:mb-8 max-[700px]:grid-cols-1 max-[700px]:gap-[10px]">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.12em] text-accent">
            02 / Toolkit
          </p>
          <h2 className="m-0 text-[clamp(42px,5vw,64px)] tracking-[-.05em]">
            Skills
          </h2>
        </div>
        <div className="grid grid-cols-[1fr_280px] gap-7 max-[900px]:grid-cols-1">
          <div className="rounded-[18px] border border-line bg-white p-7">
            <h3 className="mt-0 mb-6 text-lg">Languages & Frameworks</h3>
            <div className="grid grid-cols-8 gap-x-2 gap-y-3 max-[700px]:grid-cols-4">
              {skills.map((skill) => (
                <div
                  className="flex min-h-[82px] flex-col items-center justify-center gap-2 rounded-xl transition-[translate,background-color] duration-200 hover:-translate-y-[3px] hover:bg-accent-light"
                  key={skill.name}
                  title={skill.name}
                >
                  <span
                    className="text-[34px] text-accent-dark"
                    aria-hidden="true"
                  >
                    {skill.icon}
                  </span>
                  <p className="m-0 text-center text-[10px] text-muted">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[18px] border border-line bg-white p-7">
            <h3 className="mt-0 mb-6 text-lg">Engineering</h3>
            <div className="grid gap-[10px] max-[900px]:grid-cols-2 max-[700px]:grid-cols-1">
              {engineeringSkills.map((skill) => (
                <div
                  className="flex min-h-12 items-center gap-3 border-b border-[#edf0f5] last:border-b-0 max-[900px]:odd:border-r max-[900px]:odd:pr-3 max-[700px]:odd:border-r-0 max-[700px]:odd:pr-0"
                  key={skill.name}
                >
                  <span className="grid size-[34px] shrink-0 place-items-center rounded-lg bg-accent-light text-accent">
                    {skill.icon}
                  </span>
                  <p className="m-0 text-[13px] font-bold">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-[min(1120px,calc(100%-48px))] scroll-mt-5 border-t border-line py-[100px] max-[700px]:w-[calc(100%-32px)] max-[700px]:py-[72px]"
        id="projects"
      >
        <div className="mb-12 grid grid-cols-[180px_1fr] items-end max-[700px]:mb-8 max-[700px]:grid-cols-1 max-[700px]:gap-[10px]">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.12em] text-accent">
            03 / Selected work
          </p>
          <h2 className="m-0 text-[clamp(42px,5vw,64px)] tracking-[-.05em]">
            Projects
          </h2>
        </div>
        <Projects />
      </section>

      <section className="mx-auto w-[min(1120px,calc(100%-48px))] border-t border-line py-[100px] max-[700px]:w-[calc(100%-32px)] max-[700px]:py-[72px]">
        <div className="mb-12 grid grid-cols-[180px_1fr] items-end max-[700px]:mb-8 max-[700px]:grid-cols-1 max-[700px]:gap-[10px]">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[.12em] text-accent">
            04 / Education
          </p>
          <h2 className="m-0 text-[clamp(42px,5vw,64px)] tracking-[-.05em]">
            Learning
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-[18px] max-[700px]:grid-cols-1">
          {educations.map((edu) => (
            <article
              className="rounded-[18px] border border-line bg-white p-7"
              key={`${edu.company}-${edu.startDate}`}
            >
              <p className="mb-2 text-[11px] uppercase tracking-[.08em] text-muted">
                {edu.startDate} - {edu.endDate || "Present"}
              </p>
              <h3 className="mt-0 mb-[7px] text-xl">{edu.title}</h3>
              <p className="m-0 text-muted">{edu.company}</p>
              {edu.company.includes("Siegen") && (
                <span className="mt-[18px] block border-t border-[#edf0f5] pt-[18px] text-[13px] leading-[1.55] text-[#626a7b]">
                  GPA: 1.3 · Qualitative analysis, CSCW/CSCL, UX design
                </span>
              )}
              {edu.company.includes("Sharif") && (
                <span className="mt-[18px] block border-t border-[#edf0f5] pt-[18px] text-[13px] leading-[1.55] text-[#626a7b]">
                  GPA: 2.4 · Algorithms, software engineering, AI, mobile
                  programming
                </span>
              )}
            </article>
          ))}
        </div>
      </section>

      <footer className="flex min-h-[260px] w-full items-center justify-between bg-[#171826] px-[max(48px,calc((100%-1120px)/2))] py-[60px] text-white max-[700px]:min-h-[300px] max-[700px]:flex-col max-[700px]:items-start max-[700px]:justify-center max-[700px]:gap-7 max-[700px]:px-8 max-[700px]:py-12">
        <div>
          <p className="mb-[10px] text-[#b6b6c7]">
            Have a project or opportunity?
          </p>
          <h2 className="m-0 text-[clamp(32px,4vw,52px)] tracking-[-.04em]">
            Let&apos;s create something meaningful.
          </h2>
        </div>
        <a
          className="inline-flex items-center justify-center gap-5 rounded-full bg-white py-[15px] pr-5 pl-6 text-sm font-bold text-[#171826] transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white"
          href="mailto:negar.nobakhti01@gmail.com"
        >
          Get in touch{" "}
          <span className="grid size-[26px] place-items-center rounded-full bg-accent text-white">
            ↗
          </span>
        </a>
      </footer>
    </div>
  );
}
