import {
  FaBookOpen,
  FaGamepad,
  FaLaptopCode,
  FaPeopleGroup,
  FaPersonSwimming,
  FaPuzzlePiece,
  FaUtensils,
  FaUsersViewfinder,
} from "react-icons/fa6";
import { HiOutlineChatBubbleLeft } from "react-icons/hi2";
import { PiYarnFill } from "react-icons/pi";

export const hobbies = [
  {
    name: "Crocheting",
    note: "Building one stitch at a time",
    icon: PiYarnFill,
    iconColor: "text-accent",
    tilt: "rotate-[-2deg]",
    hoverTilt: "hover:rotate-[-6deg]",
  },
  {
    name: "Swimming",
    note: "Former regional team swimmer",
    icon: FaPersonSwimming,
    iconColor: "text-accent-dark",
    tilt: "rotate-[1.5deg]",
    hoverTilt: "hover:rotate-[3deg]",
  },
  {
    name: "Cooking",
    note: "A little bit of every flavor",
    icon: FaUtensils,
    iconColor: "text-status",
    tilt: "rotate-[2deg]",
    hoverTilt: "hover:rotate-[6deg]",
  },
  {
    name: "Jigsaw puzzles",
    note: "Patience makes the picture",
    icon: FaPuzzlePiece,
    iconColor: "text-foreground",
    tilt: "rotate-[-1.5deg]",
    hoverTilt: "hover:rotate-[-3deg]",
  },
  {
    name: "Anime & Manga",
    note: "Always open to a recommendation",
    icon: HiOutlineChatBubbleLeft,
    iconColor: "text-accent-dark",
    tilt: "rotate-[1deg]",
    hoverTilt: "hover:rotate-[3deg]",
  },
  {
    name: "Reading",
    note: "More fiction than not",
    icon: FaBookOpen,
    iconColor: "text-status",
    tilt: "rotate-[1.5deg]",
    hoverTilt: "hover:rotate-[3deg]",
  },
  {
    name: "Gaming",
    note: "A different kind of world exploration",
    icon: FaGamepad,
    iconColor: "text-accent",
    tilt: "rotate-[-2deg]",
    hoverTilt: "hover:rotate-[-6deg]",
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
