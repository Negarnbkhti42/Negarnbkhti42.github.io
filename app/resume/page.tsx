import Experience from "./components/Experience";
import Volunteership from "./components/Volunteership";
import Achievements from "./components/Achievements";
import experiences from "@/app/data/experiences.json";

export default function ResumePage() {
  return (
    <main className="page-container scroll-mt-5 border-t border-line py-18 tablet:py-25">
      <header className="mb-12 grid section-heading-columns items-end gap-2.5 tablet:mb-20 tablet:gap-0">
        <h1 className="m-0 text-section tracking-tight">Resum&eacute;</h1>
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
          My professional experiences and achievements
        </p>
      </header>
      <section className="mb-18 tablet:mb-25">
        <div className="mb-8 grid section-heading-columns items-end gap-2.5 tablet:mb-12 tablet:gap-0">
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
            01 / Career
          </p>
          <h2 className="m-0 text-section tracking-tight">Experience</h2>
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
      <div className="grid gap-18 tablet:gap-25">
        <Volunteership />
        <Achievements />
      </div>
    </main>
  );
}
