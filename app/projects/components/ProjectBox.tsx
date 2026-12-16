import Link from "next/link";

interface ProjectBoxProps {
  project: {
    id: string;
    title: string;
    period: string;
    skills: string[];
    summary: string;
    tasks?: string[];
  };
}

export default function ProjectBox({ project }: Readonly<ProjectBoxProps>) {
  return (
    <article className="relative grid gap-6 overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg tablet:grid-cols-[minmax(0,1fr)_minmax(16rem,0.55fr)] tablet:p-8">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent">
          {project.period}
        </p>
        <h2 className="mt-0 mb-3 text-section">{project.title}</h2>

        <div className="mb-5 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <span
              className="rounded-full border border-accent/20 bg-accent-soft px-2.5 py-1.5 text-xs font-bold text-accent-dark"
              key={skill}
            >
              {skill}
            </span>
          ))}
        </div>

        <h3 className="mb-2 text-base font-bold">Summary</h3>
        <p className="m-0 text-base leading-relaxed text-muted">
          {project.summary}
        </p>
      </div>

      <div className="flex flex-col border-t border-line pt-5 tablet:border-t-0 tablet:border-l tablet:pt-0 tablet:pl-6">
        <h3 className="mb-3 text-base font-bold">Tasks</h3>
        {project.tasks?.length ? (
          <ul className="m-0 flex-1 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
            {project.tasks.map((task, index) => (
              <li
                className="mb-2 last:mb-0"
                key={`${project.id}-task-${index}`}
              >
                {task}
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 flex-1 text-sm leading-relaxed text-muted">
            Project details are available on the full project page.
          </p>
        )}

        <Link
          className="mt-5 inline-flex w-fit items-center gap-3 rounded-full bg-accent px-4.5 py-2.5 text-sm font-bold text-surface transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-dark"
          href={`/projects/${project.id}`}
          aria-label={`View full details for ${project.title}`}
        >
          Full details <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
