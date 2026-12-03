import Experience from "../components/Experience";
import experiences from "../data/experiences.json";

export default function Experiences() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-6xl flex-col items-center py-32 px-16 sm:items-start">
        <div className="flex flex-col items-start justify-center w-full gap-4 mt-2">
          <h2 className="text-2xl font-bold">Work Experience</h2>
          <div className="flex flex-col gap-4 w-full">
            {experiences.map((experience) => (
              <Experience
                key={`${experience.company}-${experience.startDate}`}
                {...experience}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
