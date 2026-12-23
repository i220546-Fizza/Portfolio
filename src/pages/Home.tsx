import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { CvButton, Pending, ProjectCard, Section, Tags } from "../components/ui";
import { experience, freelanceNote, profile, projects, research, services, skills } from "../data/content";

const facts = [["Now", "MS Artificial Intelligence, NUST Islamabad"], ["Degree", "BS Artificial Intelligence, FAST-NUCES, 2022 to 2026"], ["Based in", profile.location], ["Focus", "Machine learning, NLP and computer vision"]];

export function Home() {
  return (
    <>
      <div className="wrap grid gap-12 pt-16 sm:pt-24 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <div className="rise">
          <p className="text-sm font-semibold text-clay">{profile.role}</p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-6xl">Machine learning that works inside real applications.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">I am {profile.name}. I build models in Python, and the APIs and interfaces that let people use them.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-solid" to={{ pathname: "/", hash: "#projects" }}>View Projects</Link>
            <CvButton />
            <a className="btn btn-line" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </div>
        <dl className="rise divide-y divide-line rounded-lg border border-line bg-sand px-6">
          {facts.map(([k, v]) => (
            <div key={k} className="py-4"><dt className="text-xs font-semibold text-olive">{k}</dt><dd className="mt-1">{v}</dd></div>
          ))}
        </dl>
      </div>

      <Section id="about" title="About me">
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
          <p>I completed a BS in Artificial Intelligence at FAST-NUCES Islamabad and am now studying for an MS in Artificial Intelligence at NUST.</p>
          <p>My work spans retrieval pipelines and fine-tuned language models, computer vision, explainable machine learning and predictive modelling. I care about models whose behaviour can be checked and explained.</p>
        </div>
      </Section>

      <Section id="skills" title="Technical skills">
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map(([group, items]) => <div key={group}><h3 className="mb-3 text-lg font-semibold">{group}</h3><Tags items={items} /></div>)}
        </div>
      </Section>

      <section id="projects" aria-labelledby="projects-title" className="wrap pt-20 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-line pt-8">
          <h2 id="projects-title" className="text-3xl font-semibold text-olive">Featured projects</h2>
          <Link to="/work" className="text-sm font-semibold text-clay underline underline-offset-4">All work samples</Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.filter((p) => p.featured).map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>

      <Section id="research" title="Research and academic work">
        <ul className="divide-y divide-line">
          {research.map((r) => <li key={r.title} className="py-4 first:pt-0"><h3 className="text-lg font-semibold">{r.title}</h3><p className="mt-1 text-muted">{r.text || <Pending>titles, venues and links</Pending>}</p></li>)}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-7">
          {experience.map((x) => (
            <li key={x.title} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <p className="text-sm text-clay">{x.when}</p>
              <div><h3 className="text-lg font-semibold">{x.title}, {x.place}</h3><p className="mt-1 text-muted">{x.text}</p></div>
            </li>
          ))}
          <li className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <p className="text-sm text-clay">Freelance</p>
            <p>{freelanceNote || <Pending>freelance clients and the work delivered</Pending>}</p>
          </li>
        </ol>
      </Section>

      <Section id="services" title="Services" intro="Freelance and contract work.">
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {services.map(([t, d]) => <div key={t} className="bg-paper p-5"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{d}</p></div>)}
        </div>
      </Section>

      <Section id="contact" title="Contact" intro="For roles, research collaboration or freelance projects.">
        <ul className="mb-8 space-y-2">
          <li>Email: <a className="text-clay underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li>LinkedIn: <a className="text-clay underline" href={profile.linkedin} target="_blank" rel="noreferrer">Fizza Sarfraz</a></li>
          <li>GitHub: <a className="text-clay underline" href={profile.github} target="_blank" rel="noreferrer">fizzasarfraz515</a></li>
          <li>Fiverr: {profile.fiverr ? <a className="text-clay underline" href={profile.fiverr} target="_blank" rel="noreferrer">View profile</a> : <Pending>profile link</Pending>}</li>
        </ul>
        <ContactForm />
      </Section>
    </>
  );
}
