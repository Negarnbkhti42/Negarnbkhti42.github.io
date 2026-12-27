import styles from "../about.module.css";
import { IconType } from "react-icons";

interface HobbyCardProps {
  hobby: {
    name: string;
    note: string;
    icon: IconType;
    iconColor: string;
    tilt: string;
    hoverTilt: string;
  };
}

export default function HobbyCard({ hobby }: Readonly<HobbyCardProps>) {
  const HobbyIcon = hobby.icon;
  return (
    <div
      className={`origin-center transition-transform duration-300 ${hobby.tilt} hover:${hobby.hoverTilt} min-h-36 rounded-xl border border-line bg-surface p-4 text-foreground tablet:min-h-40 tablet:p-5`}
      key={hobby.name}
      // style={{ animationDelay: `${index * 70}ms` }}
    >
      <span aria-hidden="true" className={`text-2xl ${hobby.iconColor}`}>
        <HobbyIcon />
      </span>
      <h3 className="mt-3 mb-1 text-base font-extrabold tablet:text-lg">
        {hobby.name}
      </h3>
      <p className="m-0 text-xs leading-relaxed text-muted tablet:text-sm">
        {hobby.note}
      </p>
    </div>
  );
}
