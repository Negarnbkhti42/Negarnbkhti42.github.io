import projects from "@/app/data/projects.json";
import ProjectBox from "./components/ProjectBox";

export default function ProjectsPage() {
  return (
    <div className="py-18 tablet:py-25">
      <header className="mb-12 grid section-heading-columns items-end gap-2.5 tablet:mb-20 tablet:gap-0">
        <h1 className="m-0 text-header tracking-tight">Projects</h1>
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
          Portfolio / Selected work
        </p>
      </header>

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <ProjectBox project={project} key={project.id} />
        ))}
      </div>
    </div>
  );
}
