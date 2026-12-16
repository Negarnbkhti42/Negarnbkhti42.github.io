import projects from "../data/projects.json";

export function getProjectById(id: string) {
    return projects.find((project) => project.id === id);
}