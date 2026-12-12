import { SiKotlin, SiPython, SiElasticsearch, SiJavascript } from "react-icons/si";
import { JSX } from "react/jsx-runtime";

export function getSkillIcon(skill: string): JSX.Element | null {
    switch (skill) {
        case "Kotlin":
            return <SiKotlin />;
        case "Python":
            return <SiPython />;
        case "Elasticsearch":
            return <SiElasticsearch />;
        case "JavaScript":
            return <SiJavascript />;
        default:
            return null;
    }
}