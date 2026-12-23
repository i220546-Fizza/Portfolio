import { Link, useParams } from "react-router-dom";
import { Pending, Tags } from "../components/ui";
import { profile, projects } from "../data/content";
import { NotFound } from "./NotFound";

export function ProjectDetail() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="wrap !max-w-3xl pt-14">
      <Link to="/work" className="text-sm font-semibold text-clay">← All work samples</Link>
      <p className="mt-8 text-sm font-semibold text-clay">{p.category}</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{p.title}</h1>
      <p className="mt-5 text-xl leading-relaxed text-muted">{p.summary}</p>
      <h2 className="mt-12 text-2xl font-semibold text-olive">What it does</h2>
      {p.details.map((d) => <p key={d} className="mt-4 leading-relaxed">{d}</p>)}
      <h2 className="mt-10 text-2xl font-semibold text-olive">Technologies</h2>
      <div className="mt-4"><Tags items={p.stack} /></div>
      <h2 className="mt-10 text-2xl font-semibold text-olive">Challenge</h2>
      <p className="mt-3">{p.challenge || <Pending>the hardest problem solved and how</Pending>}</p>
      <h2 className="mt-10 text-2xl font-semibold text-olive">Outcome</h2>
      <p className="mt-3">{p.outcome || <Pending>measured results, such as accuracy or response time</Pending>}</p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        {p.repo
          ? <a className="btn btn-solid" href={p.repo} target="_blank" rel="noreferrer">View on GitHub</a>
          : <><a className="btn btn-line" href={profile.github} target="_blank" rel="noreferrer">GitHub profile</a><Pending>repository link</Pending></>}
      </div>
      <p className="mt-14 border-t border-line pt-6">Next: <Link className="font-semibold text-olive underline underline-offset-4" to={`/projects/${next.slug}`}>{next.title}</Link></p>
    </article>
  );
}
