import { Link } from "react-router-dom";
import { SkillGroups } from "../components/SkillGroups";
import { CvButton, Grid, Section, Timeline } from "../components/ui";
import { categories } from "../data/categories";
import { education, profile } from "../data/profile";
import { featured, projects } from "../data/projects";

const reasons: [string, string, string][] = [
  ["End-to-end delivery", "PrepifyAI takes textbook text through retrieval and language models to a FastAPI back end and a mobile app.", "prepifyai"],
  ["Research discipline", "The LUMOS study splits data by patient, tests once on held-out data and reports its own false-alarm problem.", "lumos"],
  ["Explainable models", "SHAP shows which features drive intrusion detection decisions.", "explainable-ai-unsw-nb15"],
];

export function Home() {
  return (
    <div className="wrap">
      <div className="grid gap-10 pt-12 sm:pt-20 lg:grid-cols-[1.7fr_1fr] lg:items-center">
        <div className="rise">
          <p className="text-sm font-semibold text-clay">{profile.role}</p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-6xl">Machine learning that works inside real applications.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">I am {profile.name}, an MS Artificial Intelligence student at NUST. I build and evaluate models for language, vision and prediction problems, then ship the APIs and interfaces around them.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-solid" to="/featured">View Projects</Link>
            <CvButton />
            <Link className="btn btn-line" to="/contact">Contact me</Link>
          </div>
          <p className="mt-5 flex flex-wrap gap-5 text-sm font-semibold text-olive">
            <a className="underline underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="underline underline-offset-4" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={720} height={900} className="rise mx-auto w-full max-w-xs rounded-t-full border border-line bg-sand p-2 lg:max-w-sm" />
      </div>

      <Section title="Why shortlist me">
        <ul className="grid gap-5 md:grid-cols-3">
          {reasons.map(([t, d, slug]) => (
            <li key={t} className="rounded-lg border border-line bg-sand p-6">
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed">{d}</p>
              <Link to={`/projects/${slug}`} className="mt-3 inline-block text-sm font-semibold text-clay underline underline-offset-4">See the evidence</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Featured projects" link={{ to: "/projects", label: `All ${projects.length} projects` }}><Grid items={featured} /></Section>

      <Section title="Problems I solve">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.id} className="bg-paper p-5"><h3 className="text-lg font-semibold"><Link to={`/${c.id}`} className="hover:text-olive">{c.title} →</Link></h3><p className="mt-2 text-sm text-muted">{c.blurb}</p></li>
          ))}
          <li className="bg-paper p-5"><h3 className="text-lg font-semibold"><Link to="/research" className="hover:text-olive">Research →</Link></h3><p className="mt-2 text-sm text-muted">Dataset shift, explainability and clinical screening.</p></li>
        </ul>
      </Section>

      <Section title="Skills" link={{ to: "/skills", label: "Skills page" }}><SkillGroups /></Section>
      <Section title="Education" link={{ to: "/resume", label: "Full resume" }}><Timeline items={education} /></Section>
    </div>
  );
}
