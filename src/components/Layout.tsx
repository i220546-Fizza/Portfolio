import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/content";

const nav = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Research", "research"], ["Experience", "experience"], ["Services", "services"], ["Contact", "contact"]];

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    setOpen(false);
    // wait a frame so the mobile menu has closed before measuring
    const frame = requestAnimationFrame(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  const links = (
    <>
      {nav.map(([label, id]) => (
        <Link key={id} to={{ pathname: "/", hash: `#${id}` }} className="py-2 text-sm text-muted hover:text-clay">{label}</Link>
      ))}
      <Link to="/work" className="py-2 text-sm font-semibold text-olive hover:text-clay">Work samples</Link>
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl font-semibold">{profile.name}</Link>
          <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">{links}</nav>
          <button type="button" className="btn btn-line !px-3 !py-2 lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && <nav aria-label="Mobile" className="wrap flex flex-col border-t border-line py-3 lg:hidden">{links}</nav>}
      </header>
      <main>{children}</main>
      <footer className="mt-24 bg-ink text-cream">
        <div className="wrap flex flex-col gap-3 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>{profile.name} · {profile.location}</p>
          <p className="flex gap-5">
            <a className="underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>Email</a>
            <a className="underline-offset-4 hover:underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="underline-offset-4 hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
