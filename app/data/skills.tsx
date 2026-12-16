import {
  SiAngular,
  SiCss,
  SiDjango,
  SiDart,
  SiFlutter,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiPython,
  SiReact,
  SiRedux,
  SiTypescript,
  SiGit,
  SiJest,
  SiCplusplus,
  SiMysql,
  SiTailwindcss,
  SiNextdotjs,
  SiStorybook,
} from "react-icons/si";
import { FaPuzzlePiece, FaUsers, FaRobot, FaJava } from "react-icons/fa6";
import { TbApi } from "react-icons/tb";

export const skills = [
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "CSS", icon: <SiCss /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Dart", icon: <SiDart /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Kotlin", icon: <SiKotlin /> },
  { name: "C/C++", icon: <SiCplusplus /> },
  { name: "Python", icon: <SiPython /> },
  { name: "SQL", icon: <SiMysql /> },
  { name: "React", icon: <SiReact /> },
  { name: "Angular", icon: <SiAngular /> },
  { name: "Redux", icon: <SiRedux /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Web Components", icon: <FaPuzzlePiece /> },
  { name: "Storybook", icon: <SiStorybook /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "Flutter", icon: <SiFlutter /> },
];

export const engineeringSkills = [
  { name: "Git", icon: <SiGit /> },
  { name: "Scrum", icon: <FaUsers /> },
  { name: "Unit testing", icon: <SiJest /> },
  { name: "Rest APIs", icon: <TbApi /> },
  { name: "AI-assisted work", icon: <FaRobot /> },
];
