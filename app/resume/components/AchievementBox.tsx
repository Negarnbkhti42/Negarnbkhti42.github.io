interface AchievementBoxProps {
  title: string;
  organization: string;
  year: string;
}

export default function AchievementBox({
  title,
  organization,
  year,
}: Readonly<AchievementBoxProps>) {
  return (
    <li className="rounded-2xl border border-line bg-surface p-5 tablet:p-7">
      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="m-0 text-lg">{title}</h3>
        <span className="shrink-0 text-sm font-bold text-accent">{year}</span>
      </div>
      <p className="m-0 text-sm text-muted">{organization}</p>
    </li>
  );
}
