"use client";

import { useState } from "react";
import { useLang } from "@/context/LangContext";
import { t } from "@/data/translations";
import { projects, categories } from "@/data/projects";
import { projectsZh, categoriesZh } from "@/data/projects.zh";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/SectionTitle";

export default function ProjectsPage() {
  const { lang } = useLang();
  const ui = t[lang].projects;
  const allProjects = lang === "zh" ? projectsZh : projects;
  const allCategories = lang === "zh" ? categoriesZh : categories;
  const [activeIdx, setActiveIdx] = useState(0);
  const filtered = allProjects.filter(project =>
    activeIdx === 0 || project.category === allCategories[activeIdx] ||
    (categories[activeIdx] === "Embedded Systems" && project.tags.some(tag => /^(STM32|ESP32)/.test(tag)))
  );

  return (
    <main className="wrap archive">
      <SectionTitle title={ui.title} subtitle={ui.sub} />
      <div className="filters">
        {allCategories.map((cat, i) => (
          <button key={cat} aria-pressed={activeIdx === i} onClick={() => setActiveIdx(i)}>{cat}</button>
        ))}
      </div>
      <div className="projects-grid" key={activeIdx}>
        {filtered.map((project, i) => <ProjectCard key={project.slug} project={project} index={i} />)}
      </div>
      {filtered.length === 0 && <p className="text-center text-[var(--soft)] mt-20">{ui.empty}</p>}
    </main>
  );
}
