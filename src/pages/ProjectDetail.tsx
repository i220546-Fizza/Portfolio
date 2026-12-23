import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Flow, StatusBadge, Tags } from "../components/ui";
import { projects } from "../data/projects";
import { NotFound } from "./NotFound";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-10"><h2 className="mb-4 text-2xl font-semibold text-olive">{title}</h2>{children}</section>;
}
const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-2 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export function ProjectDetail() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="wrap !max-w-3xl pt-14">
      <Link to="/projects" className="text-sm font-semibold text-clay">← All projects</Link>
      <p className="mt-8"><StatusBadge status={p.status} /></p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{p.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{p.summary}</p>
      {(p.repos || p.demo) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {p.demo && <a className="btn btn-solid" href={p.demo} target="_blank" rel="noreferrer">Live site</a>}
          {p.repos?.map((r) => <a key={r.url} className="btn btn-line" href={r.url} target="_blank" rel="noreferrer">{r.label} on GitHub</a>)}
        </div>
      )}
      {p.shot && <img src={p.shot} alt={`Screenshot of ${p.title}`} width={1120} height={700} className="mt-8 rounded-lg border border-line" />}
      {p.problem && <Block title="Problem"><p className="leading-relaxed">{p.problem}</p></Block>}
      {p.solution && <Block title="Solution"><p className="leading-relaxed">{p.solution}</p></Block>}
      {p.contribution && <Block title="My contribution"><p className="leading-relaxed">{p.contribution}</p></Block>}
      {p.features && <Block title="Key features"><List items={p.features} /></Block>}
      {p.flow && <Block title="Workflow"><Flow steps={p.flow} /></Block>}
      {p.results && <Block title="Results"><List items={p.results} /></Block>}
      <Block title="Technologies"><Tags items={p.tech} /></Block>
      <p className="mt-14 border-t border-line pt-6">Next: <Link className="font-semibold text-olive underline underline-offset-4" to={`/projects/${next.slug}`}>{next.title}</Link></p>
    </article>
  );
}
