import Experience from "./components/Experience";
import experiences from "../data/experiences.json";

export default function ExperiencesPage() {
  return (
    <main className="mx-auto w-[min(1120px,calc(100%-48px))] scroll-mt-5 border-t border-line py-[100px] max-[700px]:w-[calc(100%-32px)] max-[700px]:py-[72px]">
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
    </main>
  );
}
