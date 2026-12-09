interface ExperienceProps {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description?: string[];
}

export default function Experience(props: Readonly<ExperienceProps>) {
  return (
    <article className="relative grid grid-cols-[24px_1fr] gap-7 pb-[38px] max-[700px]:grid-cols-[18px_1fr] max-[700px]:gap-[10px] before:absolute before:left-[7px] before:top-[18px] before:-bottom-1 before:w-px before:bg-line before:content-[''] last:before:hidden">
      <div
        className="z-[2] mt-[7px] size-[15px] rounded-full border-4 border-background bg-secondary outline outline-1 outline-secondary"
        aria-hidden="true"
      />
      <div className="rounded-2xl border border-line bg-white px-7 py-6 max-[700px]:p-5">
        <div className="flex justify-between gap-6 max-[700px]:flex-col max-[700px]:gap-2">
          <div>
            <p className="mb-[5px] text-[13px] text-muted">{props.company}</p>
            <h3 className="m-0 text-xl">{props.title}</h3>
          </div>
          <p className="mt-1 whitespace-nowrap text-[13px] font-bold text-accent max-[700px]:whitespace-normal">
            {props.startDate} - {props.endDate || "Present"}
          </p>
        </div>
        <ul className="mt-[18px] mb-0 pl-[18px] list-disc text-sm leading-[1.7] text-[#596174] [&_li+li]:mt-1">
          {props.description?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
