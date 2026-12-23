import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import type { Project } from "../data/projects";

export function Page({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="wrap pt-14 sm:pt-20">
      <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </div>
  );
}

export function Section({ title, link, children }: { title: string; link?: { to: string; label: string }; children: ReactNode }) {
  return (
    <section className="mt-16 border-t border-line pt-8 sm:mt-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-3xl font-semibold text-olive">{title}</h2>
        {link && <Link to={link.to} className="text-sm font-semibold text-clay underline underline-offset-4">{link.label}</Link>}
      </div>
      {children}
    </section>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="rounded border border-line bg-cream px-2.5 py-1 text-xs text-muted">{t}</li>)}
    </ul>
  );
}

export function StatusBadge({ status }: { status: Project["status"] }) {
  const tone = status === "Completed" ? "bg-olive text-cream" : status === "In progress" ? "bg-clay text-cream" : "border border-clay text-clay";
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{status}</span>;
}

export function Grid({ items }: { items: Project[] }) {
  return <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>;
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group relative flex flex-col gap-4 overflow-hidden rounded-lg border border-line bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-olive">
      {p.shot && <img src={p.shot} alt={`Screenshot of ${p.title}`} width={1120} height={700} loading="lazy" className="-mx-6 -mt-6 w-[calc(100%+3rem)] max-w-none border-b border-line" />}
      <div><StatusBadge status={p.status} /></div>
      <h3 className="text-2xl font-semibold">
        <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-olive">{p.title}</Link>
      </h3>
      <p className="text-sm leading-relaxed text-muted">{p.summary}</p>
      <div className="mt-auto space-y-4">
        <Tags items={p.tech.slice(0, 6)} />
        <p aria-hidden="true" className="text-sm font-semibold text-olive">View project →</p>
      </div>
    </article>
  );
}

export function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-col items-center gap-2 sm:flex-row">
          <span className="w-full rounded-md border border-olive bg-paper px-3 py-2 text-center text-sm">{s}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="rotate-90 text-clay sm:rotate-0">→</span>}
        </li>
      ))}
    </ol>
  );
}

export function Timeline({ items }: { items: { when: string; title: string; text: string }[] }) {
  return (
    <ol className="space-y-7">
      {items.map((x) => (
        <li key={x.title} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <p className="text-sm text-clay">{x.when}</p>
          <div><h3 className="text-lg font-semibold">{x.title}</h3><p className="mt-1 text-muted">{x.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function CvButton({ solid }: { solid?: boolean }) {
  return <a className={`btn ${solid ? "btn-solid" : "btn-line"}`} href={profile.cvUrl} download>Download CV</a>;
}
