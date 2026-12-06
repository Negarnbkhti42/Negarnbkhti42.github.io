interface ExperienceProps {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description?: string[];
}

export default function Experience(props: Readonly<ExperienceProps>) {
  return (
    <article className="experience-card">
      <div className="experience-marker" aria-hidden="true" />
      <div className="experience-copy">
        <div className="experience-heading">
          <div>
            <p className="experience-company">{props.company}</p>
            <h3>{props.title}</h3>
          </div>
          <p className="experience-date">
            {props.startDate} - {props.endDate || "Present"}
          </p>
        </div>
        <ul className="experience-description">
        {props.description?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
        </ul>
      </div>
    </article>
  );
}
