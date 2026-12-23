import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { categories } from "./data/categories";
import { AllProjects, Category, Work } from "./pages/Galleries";
import { Home } from "./pages/Home";
import { About, Contact, Featured, Research, Resume, Skills } from "./pages/Info";
import { NotFound } from "./pages/NotFound";
import { ProjectDetail } from "./pages/ProjectDetail";
import { pageTitle } from "./seo";

export function App() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = pageTitle(pathname); }, [pathname]);
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/projects" element={<AllProjects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        {categories.map((c) => <Route key={c.id} path={`/${c.id}`} element={<Category key={c.id} id={c.id} />} />)}
        <Route path="/research" element={<Research />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/work" element={<Work />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
