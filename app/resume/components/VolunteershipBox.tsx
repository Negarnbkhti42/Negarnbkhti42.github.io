interface VolunteershipBoxProps {
  title: string;
  organization: string;
  location: string;
  year: string;
  description: string;
}

export default function VolunteershipBox({
  title,
  organization,
  location,
  year,
  description,
}: Readonly<VolunteershipBoxProps>) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 tablet:p-7">
      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="m-0 text-xl">{title}</h3>
        <span className="shrink-0 text-sm font-bold text-accent">{year}</span>
      </div>
      <p className="mb-1 text-sm font-bold">{organization}</p>
      <p className="mt-0 mb-4 text-sm text-muted">{location}</p>
      <p className="m-0 text-sm leading-relaxed text-muted">{description}</p>
    </article>
  );
}
