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
    <div className="grid gap-4.5">
      <div className="flex items-center gap-4.5">
        <div
          className="grid size-12 place-items-center rounded-xl bg-accent-soft text-2xl text-accent tablet:size-14.5"
          aria-hidden="true"
        >
          {getSkillIcon(project.skills[0])}
        </div>
        <div>
          <h3 className="text-lg font-semibold tablet:text-xl">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground tablet:text-base">
            {project.period}
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground tablet:text-base">
        {project.summary}
      </p>
      <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground tablet:text-base">
        {project.details.map((detail, index) => (
          <li key={index}>{detail}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {project.skills.map((skill, index) => (
          <span
            key={index}
            className="rounded-full border border-line px-2.5 py-1.5 text-xs text-muted-foreground"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
