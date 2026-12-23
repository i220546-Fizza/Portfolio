import { useState } from "react";
import { Grid, Page, Section, Tags } from "../components/ui";
import { categories, type CategoryId } from "../data/categories";
import { featured, projects, undocumented } from "../data/projects";

export function Category({ id }: { id: CategoryId }) {
  const c = categories.find((x) => x.id === id)!;
  return <Page title={c.title} intro={c.blurb}><Grid items={projects.filter((p) => p.categories.includes(id))} /></Page>;
}

export function AllProjects() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const options = [{ id: "all" as const, title: "All" }, ...categories, { id: "research" as const, title: "Research" }];
  return (
    <Page title="All projects" intro="Each card shows its status: completed, in progress or concept.">
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={filter === o.id} onClick={() => setFilter(o.id)} className={`cursor-pointer rounded-full border border-olive px-4 py-1.5 text-sm ${filter === o.id ? "bg-olive text-cream" : "text-olive"}`}>{o.title}</button>
        ))}
      </div>
      <Grid items={projects.filter((p) => filter === "all" || p.categories.includes(filter))} />
      <Section title="Further coursework and prototypes">
        <p className="mb-4 text-muted">Write-ups for these are not published yet.</p>
        <Tags items={undocumented} />
      </Section>
    </Page>
  );
}

/** The single link to send when an employer asks for work samples. */
export function Work() {
  const rest = projects.filter((p) => !featured.includes(p));
  return (
    <Page title="Work samples" intro="Selected machine learning, vision, language and software projects by Fizza Sarfraz.">
      <Grid items={featured} />
      <Section title="More work"><Grid items={rest} /></Section>
    </Page>
  );
}
