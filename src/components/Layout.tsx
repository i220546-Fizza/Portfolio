import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { categories } from "../data/categories";
import { profile } from "../data/profile";

const nav: [string, string][] = [["About", "/about"], ["Skills", "/skills"], ["Featured", "/featured"], ["All projects", "/projects"], ["Research", "/research"], ["Resume", "/resume"], ["Contact", "/contact"]];

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  const links = nav.map(([label, to]) => (
    <NavLink key={to} to={to} end className={({ isActive }) => `py-2 text-sm hover:text-clay ${isActive ? "font-semibold text-olive underline underline-offset-8" : "text-muted"}`}>{label}</NavLink>
  ));

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl font-semibold">{profile.name}</Link>
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">{links}</nav>
          <button type="button" className="btn btn-line !px-3 !py-2 lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        </div>
        {open && <nav aria-label="Mobile" className="wrap flex flex-col border-t border-line py-3 lg:hidden">{links}</nav>}
      </header>
      <main>{children}</main>
      <footer className="mt-24 bg-ink text-cream">
        <div className="wrap space-y-6 py-10 text-sm">
          <nav aria-label="Project areas" className="flex flex-wrap gap-x-6 gap-y-2">
            {categories.map((c) => <Link key={c.id} to={`/${c.id}`} className="underline-offset-4 hover:underline">{c.title}</Link>)}
            <Link to="/work" className="underline-offset-4 hover:underline">Work samples</Link>
          </nav>
          <div className="flex flex-col gap-3 border-t border-cream/20 pt-6 sm:flex-row sm:justify-between">
            <p>{profile.name} · {profile.location}</p>
            <p className="flex flex-wrap gap-5">
              {[["Email", `mailto:${profile.email}`], ["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Fiverr", profile.fiverr]].map(([l, h]) => (
                <a key={l} className="underline-offset-4 hover:underline" href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l}</a>
              ))}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
