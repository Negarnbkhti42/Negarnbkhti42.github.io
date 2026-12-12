import { getProjectById } from "@/app/lib/projects";
import { getSkillIcon } from "@/app/lib/skills";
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
      </header>
      <div className="mx-6 flex flex-col gap-10 desktop:w-2/3">
        <section className="grid gap-2.5">
          <h2 className="text-section border-b border-line pb-2">
            Description
          </h2>
          <p className="m-0 text-lg">{project.description}</p>
        </section>
        <section className="grid gap-2.5">
          <h2 className="text-section border-b border-line pb-2">Tasks</h2>
          <ul className="m-0 pl-5 list-inside list-disc text-lg">
            {project.details.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
          <p className="m-0 text-lg">Personal contributions:</p>
          <ul className="m-0 pl-5 list-inside list-disc text-lg">
            {project.contributions.map((contribution, index) => (
              <li key={index}>{contribution}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
