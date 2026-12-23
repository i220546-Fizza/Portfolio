import { categories } from "./data/categories";
import { profile } from "./data/profile";
import { projects } from "./data/projects";

const pages: Record<string, [string, string]> = {
  "/": ["AI/ML Developer and Data Scientist", "Fizza Sarfraz is an AI/ML developer and MS AI student in Islamabad building machine learning, NLP and computer vision applications."],
  "/about": ["About", "Background, education and research interests of Fizza Sarfraz."],
  "/skills": ["Technical Skills", "Machine learning, deep learning, NLP, computer vision, data and full-stack skills."],
  "/featured": ["Featured Projects", "Selected AI, research and full-stack projects."],
  "/projects": ["All Projects", "Every project by Fizza Sarfraz, with its status."],
  "/research": ["Research and Publications", "Research on dataset shift, explainable AI and cognitive screening."],
  "/resume": ["Resume", "Experience, education, certifications and a downloadable CV."],
  "/contact": ["Contact", "Contact Fizza Sarfraz for roles, research or freelance work."],
  "/work": ["Work Samples", "Selected work samples by Fizza Sarfraz."],
  ...Object.fromEntries(categories.map((c) => [`/${c.id}`, [c.title, c.blurb]])),
};

export const routes = [...Object.keys(pages), ...projects.map((p) => `/projects/${p.slug}`)];

const find = (path: string): [string, string] => {
  const p = projects.find((x) => path === `/projects/${x.slug}`);
  return p ? [p.title, p.summary] : pages[path] ?? pages["/"];
};

export const pageTitle = (path: string) => path === "/" ? `${profile.name} | ${pages["/"][0]}` : `${find(path)[0]} | ${profile.name}`;
export const pageDescription = (path: string) => find(path)[1];
