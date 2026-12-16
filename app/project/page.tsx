import projects from "@/app/data/projects.json";
import ProjectBox from "./components/ProjectBox";

export default function ProjectsPage() {
  return (
    <div className="py-18 tablet:py-25">
      <header className="mb-10 border-b border-line pb-6">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-accent">
          Portfolio / Selected work
        </p>
        <h1 className="m-0 text-header tracking-tight">Projects</h1>
      </header>

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <ProjectBox project={project} key={project.id} />
        ))}
      </div>
    </div>
  );
}
