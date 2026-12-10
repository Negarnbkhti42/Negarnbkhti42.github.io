import Experience from "./components/Experience";
import experiences from "../data/experiences.json";

export default function ExperiencesPage() {
  return (
    <main className="page-container scroll-mt-5 border-t border-line py-25 max-mobile:py-18">
      <div className="mb-12 grid section-heading-columns items-end max-mobile:mb-8 max-mobile:gap-2.5">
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
    </main>
  );
}
