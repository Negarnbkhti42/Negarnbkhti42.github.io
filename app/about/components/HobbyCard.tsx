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
      className={`relative origin-center transition-transform duration-300 ${hobby.tilt} ${hobby.hoverTilt} min-h-36 border border-line bg-surface p-4 text-foreground tablet:min-h-40 tablet:p-5     before:content-[''] before:absolute before:-top-3 before:left-1/2
    before:-translate-x-1/2 before:-rotate-2 before:w-28 before:h-7
    before:bg-white/40 before:backdrop-blur-[1px]
    before:border-x-2 before:border-dashed before:border-white/70
    before:shadow-sm`}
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
