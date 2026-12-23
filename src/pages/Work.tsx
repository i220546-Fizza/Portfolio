import { ProjectCard } from "../components/ui";
import { moreWork, projects } from "../data/content";

export function Work() {
  return (
    <div className="wrap pt-16">
      <h1 className="text-4xl font-semibold sm:text-5xl">Work samples</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">Machine learning, computer vision, language and web projects by Fizza Sarfraz.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      <h2 className="mt-20 border-t border-line pt-8 text-3xl font-semibold text-olive">More projects</h2>
      <ul className="mt-4 divide-y divide-line">
        {moreWork.map((w) => (
          <li key={w.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div><h3 className="text-xl font-semibold">{w.title}</h3><p className="mt-1 text-muted">{w.text}</p></div>
            {w.url && <a className="shrink-0 text-sm font-semibold text-clay underline underline-offset-4" href={w.url} target="_blank" rel="noreferrer">{w.label}</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}
