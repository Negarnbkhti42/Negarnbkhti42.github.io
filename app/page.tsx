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
    <div className="portfolio">
      <nav className="nav" aria-label="Primary navigation">
        <a className="nav-brand" href="#top">NN</a>
        <div className="nav-links">
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
        <a className="nav-contact" href="mailto:negar.nobakhti01@gmail.com">
          Let&apos;s talk
        </a>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1>Negar <strong>Nobakhti</strong></h1>
          <p className="hero-role">Human-Computer Interaction · Software Engineering</p>
          <p className="hero-bio">
            I create usable, impactful, and maintainable digital systems
            through thoughtful problem identification, user-centered design,
            and close collaboration.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">Explore my work <span>↓</span></a>
            <a className="text-button" href="mailto:negar.nobakhti01@gmail.com">
              <FaEnvelope /> Email me
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          <Image
            src="/Negar_Headshot_nobg.png"
            alt="Portrait of Negar Nobakhti"
            width={300}
            height={400}
            className="portrait"
            priority
          />
          <div className="portrait-accent" />
        </div>
        <div className="hero-meta">
          <span><FaLocationDot /> Siegen, Germany</span>
          <a href="mailto:negar.nobakhti01@gmail.com"><FaEnvelope /> negar.nobakhti01@gmail.com</a>
          <a href="https://github.com/Negarnbkhti42" target="_blank" rel="noreferrer"><FaGithub /> Negarnbkhti42</a>
          <a href="https://www.linkedin.com/in/negar-nobakhti-586548177" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        </div>
      </header>

      <section className="section" id="experience">
        <div className="section-heading">
          <p>01 / Career</p>
          <h2>Experience</h2>
        </div>
        <div className="experience-list">
          {experiences.map((experience) => (
            <Experience
              key={`${experience.company}-${experience.startDate}-${experience.title}`}
              {...experience}
            />
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p>02 / Toolkit</p>
          <h2>Skills</h2>
        </div>
        <div className="skills-layout">
          <div className="skill-group">
            <h3>Languages & Frameworks</h3>
            <div className="icon-grid">
              {skills.map((skill) => (
                <div className="skill-icon" key={skill.name} title={skill.name}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <p>{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="skill-group engineering">
            <h3>Engineering</h3>
            <div className="engineering-grid">
              {engineeringSkills.map((skill) => (
                <div className="engineering-item" key={skill.name}>
                  <span>{skill.icon}</span>
                  <p>{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p>03 / Selected work</p>
          <h2>Projects</h2>
        </div>
        <Projects />
      </section>

      <section className="section education-section">
        <div className="section-heading">
          <p>04 / Education</p>
          <h2>Learning</h2>
        </div>
        <div className="education-grid">
          {educations.map((edu) => (
            <article className="education-card" key={`${edu.company}-${edu.startDate}`}>
              <p className="project-period">{edu.startDate} - {edu.endDate || "Present"}</p>
              <h3>{edu.title}</h3>
              <p>{edu.company}</p>
              {edu.company.includes("Siegen") && (
                <span className="education-detail">GPA: 1.3 · Qualitative analysis, CSCW/CSCL, UX design</span>
              )}
              {edu.company.includes("Sharif") && (
                <span className="education-detail">GPA: 2.4 · Algorithms, software engineering, AI, mobile programming</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <p>Have a project or opportunity?</p>
          <h2>Let&apos;s create something meaningful.</h2>
        </div>
        <a className="primary-button" href="mailto:negar.nobakhti01@gmail.com">Get in touch <span>↗</span></a>
      </footer>
    </div>
  );
}
