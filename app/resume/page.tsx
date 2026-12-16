import Experience from "./components/Experience";
import Volunteership from "./components/Volunteership";
import Achievements from "./components/Achievements";
import experiences from "@/app/data/experiences.json";
import educations from "@/app/data/education.json";

export default function ResumePage() {
  return (
    <main className="scroll-mt-5 py-18 tablet:py-25">
      <header className="mb-12 grid section-heading-columns items-end gap-2.5 tablet:mb-20 tablet:gap-0">
        <h1 className="m-0 text-header tracking-tight">Resum&eacute;</h1>
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
          My professional experiences and achievements
        </p>
      </header>
      <div className="flex flex-col gap-10 tablet:gap-18">
        <section>
          <div className="mb-4 grid section-heading-columns items-end gap-2.5 tablet:gap-0">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
              01 / Career
            </p>
            <h2 className="m-0 text-section tracking-tight">Experience</h2>
          </div>
          <div className="relative last:-mb-9.5">
            {experiences.map((experience) => (
              <Experience
                key={`${experience.company}-${experience.startDate}-${experience.title}`}
                {...experience}
              />
            ))}
          </div>
        </section>
        <section>
          <div className="mb-4 grid section-heading-columns items-end gap-2.5 tablet:gap-0">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
              02 / Education
            </p>
            <h2 className="m-0 text-section tracking-tight">Learning</h2>
          </div>
          <div className="grid grid-cols-1 gap-4.5 tablet:grid-cols-2">
            {educations.map((edu) => (
              <article
                className="rounded-2xl border border-line bg-surface p-7"
                key={`${edu.company}-${edu.startDate}`}
              >
                <p className="mb-2 text-xs uppercase tracking-wider text-muted">
                  {edu.startDate} - {edu.endDate || "Present"}
                </p>
                <h3 className="mt-0 mb-2 text-xl">{edu.title}</h3>
                <p className="m-0 text-muted">{edu.company}</p>
                {edu.company.includes("Siegen") && (
                  <span className="mt-4.5 block border-t border-line pt-4.5 text-sm leading-normal text-muted">
                    GPA: 1.3 · Qualitative analysis, CSCW/CSCL, UX design
                  </span>
                )}
                {edu.company.includes("Sharif") && (
                  <span className="mt-4.5 block border-t border-line pt-4.5 text-sm leading-normal text-muted">
                    GPA: 2.4 · Algorithms, software engineering, AI, mobile
                    programming
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>
        <Volunteership />
        <Achievements />
      </div>
    </main>
  );
}
