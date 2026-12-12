import { JSX } from "react/jsx-runtime";
import { skills } from "@/app/data/skills";

export function getSkillIcon(skill: string): JSX.Element | null {
  const skillData = skills.find((s) => s.name === skill);
  return skillData ? skillData.icon : null;
}
