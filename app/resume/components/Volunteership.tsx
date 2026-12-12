import volunteering from "@/app/data/volunteering.json";
import VolunteershipBox from "./VolunteershipBox";

export default function Volunteership() {
  return (
    <section aria-labelledby="volunteership-heading">
      <div className="mb-8 grid section-heading-columns items-end gap-2.5 tablet:mb-12 tablet:gap-0">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-accent">
          02 / Community
        </p>
        <h2
          className="m-0 text-section tracking-tight"
          id="volunteership-heading"
        >
          Volunteering
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4.5 tablet:grid-cols-2">
        {volunteering.map((item) => (
          <VolunteershipBox
            key={`${item.organization}-${item.year}`}
            {...item}
          />
        ))}
      </div>
    </section>
  );
}
