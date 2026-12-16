interface ExperienceProps {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description?: string[];
}

export default function Experience(props: Readonly<ExperienceProps>) {
  return (
    <article className="relative grid timeline-columns gap-2.5 pb-9.5 tablet:gap-7 before:absolute before:left-2 before:top-4.5 before:-bottom-1 before:w-px before:bg-line before:content-[''] last:before:hidden">
      <div
        className="z-2 mt-2 size-4 rounded-full border-4 border-background bg-accent outline outline-1 outline-accent"
        aria-hidden="true"
      />
      <div className="rounded-2xl border border-line bg-surface p-5 tablet:px-7 tablet:py-6">
        <div className="flex flex-col justify-between gap-2 tablet:flex-row tablet:gap-6">
          <div>
            <p className="mb-1.5 text-sm text-muted">{props.company}</p>
            <h3 className="m-0 text-xl">{props.title}</h3>
          </div>
          <p className="mt-1 whitespace-normal text-sm font-bold text-accent tablet:whitespace-nowrap">
            {props.startDate} - {props.endDate || "Present"}
          </p>
        </div>
        <ul className="mt-4.5 mb-0 pl-4.5 text-sm leading-relaxed marker:text-black text-muted [&_li+li]:mt-1">
          {props.description?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
