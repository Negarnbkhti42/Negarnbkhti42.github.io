import achievements from "../../data/achievements.json";
import AchievementBox from "./AchievementBox";

export default function Achievements() {
  return (
    <section aria-labelledby="achievements-heading">
      <div className="mb-8 grid section-heading-columns items-end gap-2.5 tablet:mb-12 tablet:gap-0">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
          03 / Recognition
        </p>
        <h2
          className="m-0 text-section tracking-tight"
          id="achievements-heading"
        >
          Achievements &amp; Certificates
        </h2>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-4.5 p-0 tablet:grid-cols-2">
        {achievements.map((achievement) => (
          <AchievementBox
            key={`${achievement.organization}-${achievement.year}`}
            {...achievement}
          />
        ))}
      </ul>
    </section>
  );
}
