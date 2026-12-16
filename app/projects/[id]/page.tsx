import { getProjectById } from "@/app/lib/projects";
import projects from "@/app/data/projects.json";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return <div>Project not found</div>;
  }
  return (
    <div className="flex flex-col gap-10 py-10 tablet:py-18">
      <header>
        <h1 className="m-0 text-header tracking-tight">{project.title}</h1>
        <p className="m-0 text-sm font-bold uppercase tracking-wider text-accent">
          {project.period}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <span
              className="rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1.5 text-xs font-bold text-accent-dark"
              key={skill}
            >
              {skill}
            </span>
          ))}
        </div>
      </header>
      <div className="mx-6 flex flex-col gap-10 desktop:w-2/3">
        <section className="grid gap-2.5">
          <h2 className="text-section border-b border-line pb-2">
            Description
          </h2>
          <p className="m-0 text-lg">{project.description}</p>
        </section>
        {project.tasks && (
          <section className="grid gap-2.5">
            <h2 className="text-section border-b border-line pb-2">Tasks</h2>
            <ul className="m-0 pl-5 flex flex-col gap-4 list-inside text-lg">
              {project.tasks.map((task, index) => (
                <li key={index}>{task}</li>
              ))}
            </ul>
          </section>
        )}
        {project.challenges && (
          <section className="grid gap-2.5">
            <h2 className="text-section border-b border-line pb-2">
              Challenges & Lessons
            </h2>
            <ul className="m-0 pl-5 flex flex-col gap-4 leading-relaxed text-lg">
              {project.challenges.map((challenge, index) => (
                <li key={index}>{challenge}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
