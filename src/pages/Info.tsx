import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { SkillGroups } from "../components/SkillGroups";
import { CvButton, Grid, Page, Section, Tags, Timeline } from "../components/ui";
import { certifications, education, experience, profile, services } from "../data/profile";
import { featured, projects } from "../data/projects";

export function About() {
  return (
    <Page title="About me">
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
          <p>I completed a BS in Artificial Intelligence at FAST-NUCES Islamabad and am now studying for an MS in Artificial Intelligence at NUST.</p>
          <p>My work spans retrieval pipelines and fine-tuned language models, computer vision, explainable machine learning, predictive modelling and full-stack products.</p>
          <p>I care about models whose behaviour can be checked: honest baselines, held-out testing and stated limitations.</p>
          <div className="flex flex-wrap gap-3 pt-2"><CvButton solid /><Link className="btn btn-line" to="/contact">Contact me</Link></div>
        </div>
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={720} height={900} loading="lazy" className="w-full max-w-xs rounded-lg border border-line" />
      </div>
      <Section title="Research interests"><Tags items={["Explainable AI", "Dataset shift", "Medical AI", "Computer vision", "Retrieval-augmented generation"]} /></Section>
    </Page>
  );
}

export function Skills() {
  return <Page title="Technical skills" intro="Grouped by area. The project pages show where each is used."><SkillGroups /></Page>;
}

export function Featured() {
  return <Page title="Featured projects" intro="The work that best shows how I build and evaluate."><Grid items={featured} /></Page>;
}

export function Research() {
  return (
    <Page title="Research and publications" intro="Academic research work. I have no peer-reviewed publications to list yet.">
      <Grid items={projects.filter((p) => p.categories.includes("research"))} />
      <Section title="Literature review">
        <p className="max-w-2xl leading-relaxed">Team critical review of 16 digital cognitive tests for mild cognitive impairment (2021 to 2026), covering web-based and game-based batteries and how they were validated against clinical scales. It informs the HomeCog proposal.</p>
      </Section>
    </Page>
  );
}

export function Resume() {
  return (
    <Page title="Resume" intro="A one-glance summary, with a downloadable PDF for applications.">
      <CvButton solid />
      <Section title="Professional summary"><p className="max-w-3xl leading-relaxed">AI/ML engineer and Python developer. I build machine learning and LLM pipelines, FastAPI services behind them, and React or React Native interfaces on top.</p></Section>
      <Section title="Experience"><Timeline items={experience} /></Section>
      <Section title="Education"><Timeline items={education} /></Section>
      <Section title="Certifications and recognition"><ul className="list-disc space-y-2 pl-5">{certifications.map((c) => <li key={c}>{c}</li>)}</ul></Section>
      <Section title="Skills"><SkillGroups /></Section>
    </Page>
  );
}

export function Contact() {
  const rows = [["Email", profile.email, `mailto:${profile.email}`], ["LinkedIn", "Fizza Sarfraz", profile.linkedin], ["GitHub", "fizzasarfraz515", profile.github], ["Fiverr", "fizzasarfraz1", profile.fiverr]];
  return (
    <Page title="Contact" intro="For roles, research collaboration or freelance projects.">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <ul className="space-y-3">{rows.map(([k, v, href]) => <li key={k}>{k}: <a className="text-clay underline" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{v}</a></li>)}</ul>
          <p className="mt-6 flex flex-wrap gap-3"><a className="btn btn-solid" href={`mailto:${profile.email}`}>Email me</a><CvButton /></p>
        </div>
        <ContactForm />
      </div>
      <Section title="Freelance services">
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([t, d]) => <div key={t} className="bg-paper p-5"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></div>)}
        </div>
      </Section>
    </Page>
  );
}
