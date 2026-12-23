import { profile, projects } from "./data/content";

export const routes = ["/", "/work", ...projects.map((p) => `/projects/${p.slug}`)];

export function pageTitle(path: string) {
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  if (project) return `${project.title} | ${profile.name}`;
  if (path === "/work") return `Work samples | ${profile.name}`;
  return `${profile.name} | AI/ML Developer and Data Scientist`;
}

export function pageDescription(path: string) {
  const project = projects.find((p) => path === `/projects/${p.slug}`);
  if (project) return project.summary;
  if (path === "/work") return `Machine learning, computer vision, language and web projects by ${profile.name}.`;
  return `${profile.name} is an AI/ML developer and data scientist in Islamabad building machine learning, NLP and computer vision applications in Python.`;
}
