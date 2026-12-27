import {
  FaBookOpen,
  FaDumbbell,
  FaGamepad,
  FaLaptopCode,
  FaPeopleGroup,
  FaPersonSwimming,
  FaPuzzlePiece,
  FaUtensils,
  FaUsersViewfinder,
} from "react-icons/fa6";
import { SiMangaupdates } from "react-icons/si";
import { PiYarnFill } from "react-icons/pi";

export const hobbies = [
  {
    name: "Crocheting",
    note: "Building one stitch at a time",
    icon: PiYarnFill,
    iconColor: "text-accent",
    tilt: "md:rotate-[-2deg]",
  },
  {
    name: "Swimming",
    note: "Former regional team swimmer",
    icon: FaPersonSwimming,
    iconColor: "text-accent-dark",
    tilt: "md:rotate-[1.5deg]",
  },
  {
    name: "Cooking",
    note: "A little bit of every flavor",
    icon: FaUtensils,
    iconColor: "text-status",
    tilt: "md:rotate-[2deg]",
  },
  {
    name: "Jigsaw puzzles",
    note: "Patience makes the picture",
    icon: FaPuzzlePiece,
    iconColor: "text-foreground",
    tilt: "md:rotate-[-1.5deg]",
  },
  {
    name: "Anime & Manga",
    note: "Always open to a recommendation",
    icon: SiMangaupdates,
    iconColor: "text-accent-dark",
    tilt: "md:rotate-[1deg]",
  },
  {
    name: "Reading",
    note: "Fiction or not",
    icon: FaBookOpen,
    iconColor: "text-status",
    tilt: "md:rotate-[1.5deg]",
  },
  {
    name: "Gaming",
    note: "A different kind of world exploration",
    icon: FaGamepad,
    iconColor: "text-accent",
    tilt: "md:rotate-[-2deg]",
  },
];

export const interests = [
  {
    number: "01",
    title: "People before pixels",
    description:
      "I’m studying Human–Computer Interaction at Universität Siegen. I love learning what people need, then turning those insights into thoughtful, usable experiences.",
    icon: FaUsersViewfinder,
  },
  {
    number: "02",
    title: "Curious maker energy",
    description:
      "From a scrappy prototype to a carefully refactored system, I’m happiest learning by making—and making things better as I go.",
    icon: FaLaptopCode,
  },
  {
    number: "03",
    title: "Better, together",
    description:
      "Good ideas grow through collaboration. I enjoy working across disciplines, sharing what I learn, and contributing to open-source projects.",
    icon: FaPeopleGroup,
  },
];
