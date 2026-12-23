import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { profile, type Project } from "../data/content";

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap pt-20 sm:pt-28">
      <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-[16rem_1fr] lg:gap-14">
        <div>
          <h2 id={`${id}-title`} className="text-3xl font-semibold text-olive">{title}</h2>
          {intro && <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="rounded border border-line bg-cream px-2.5 py-1 text-xs text-muted">{t}</li>)}
    </ul>
  );
}

export function Pending({ children }: { children: ReactNode }) {
  return <span className="text-sm italic text-clay">To be added: {children}</span>;
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group relative flex flex-col gap-4 rounded-lg border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-olive">
      <p className="text-xs font-semibold text-clay">{p.category}</p>
      <h3 className="text-2xl font-semibold">
        <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-olive">{p.title}</Link>
      </h3>
      <p className="text-sm leading-relaxed text-muted">{p.summary}</p>
      <dl className="space-y-2 text-sm">
        <div><dt className="font-semibold">Challenge</dt><dd>{p.challenge || <Pending>the hardest problem solved</Pending>}</dd></div>
        <div><dt className="font-semibold">Outcome</dt><dd>{p.outcome || <Pending>measured results</Pending>}</dd></div>
      </dl>
      <div className="mt-auto space-y-4">
        <Tags items={p.stack} />
        <p className="flex justify-between gap-3 text-sm font-semibold text-olive">
          <span aria-hidden="true">Read case study →</span>
          {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="relative z-10 underline underline-offset-4">GitHub</a>}
        </p>
      </div>
    </article>
  );
}

export function CvButton() {
  const [asked, setAsked] = useState(false);
  if (profile.cvUrl) return <a className="btn btn-line" href={profile.cvUrl} download>Download CV</a>;
  return (
    <>
      <button type="button" className="btn btn-line" onClick={() => setAsked(true)}>Download CV</button>
      {asked && (
        <p role="status" className="w-full text-sm text-muted">
          The CV is not uploaded yet. <a className="text-clay underline" href={`mailto:${profile.email}?subject=CV%20request`}>Email me for a copy.</a>
        </p>
      )}
    </>
  );
}
