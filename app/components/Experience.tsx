interface ExperienceProps {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description?: string[];
}

export default function Experience(props: Readonly<ExperienceProps>) {
  return (
    <div className="flex flex-col gap-2 width-full p-4 relative rounded-xl border border-gbd-rim bg-gbd-surface text-gbd-fg backdrop-blur-[20px] backdrop-saturate-170 shadow-[inset_0_1px_0_var(--color-gbd-rim),0_30px_60px_-30px_rgba(0,0,0,.5)]">
      <h3 className="text-xl font-bold">{props.title}</h3>
      <p className="text-md text-gray-300 italic pl-3">
        {props.company} | {props.startDate} - {props.endDate || "Present"}
      </p>
      <ul className="list-disc list-inside text-md pl-3">
        {props.description?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
