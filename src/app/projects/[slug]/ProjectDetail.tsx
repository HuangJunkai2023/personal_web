"use client";

import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/context/LangContext";
import { t } from "@/data/translations";
import { projects } from "@/data/projects";
import { projectsZh } from "@/data/projects.zh";
import { assetPath } from "@/lib/assetPath";

export default function ProjectDetail({ slug }: { slug: string }) {
  const { lang } = useLang();
  const ui = t[lang].projects;
  const allProjects = lang === "zh" ? projectsZh : projects;
  const project = allProjects.find((p) => p.slug === slug) ?? projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const sections = [
    { title: ui.background, content: project.details.background },
    { title: ui.work, content: project.details.work },
    { title: ui.challenges, content: project.details.challenges },
    { title: ui.takeaways, content: project.details.takeaways },
  ];

  const videos = [...(project.video ? [project.video] : []), ...(project.videos ?? [])];

  return (
    <main className="max-w-4xl mx-auto px-6 py-24">
      <Link href="/projects" className="text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors">{ui.back}</Link>
      <div className="mt-8">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs font-medium font-mono text-[var(--accent)] uppercase tracking-wider">{project.category}</span>
          {project.period && <span className="text-xs text-neutral-400">{project.period}</span>}
        </div>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white">{project.title}</h1>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">{project.description}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="px-3 py-1.5 text-sm rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">{tag}</span>
        ))}
      </div>
      <div className="mt-10 aspect-video relative rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        {project.image
          ? <Image src={project.image} sizes="(max-width: 900px) 90vw, 848px" alt={project.title} fill className="object-cover" />
          : <div className="absolute inset-0 flex items-center justify-center text-neutral-400">Project Image</div>}
      </div>
      <div className="mt-16 space-y-12">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl tracking-tight font-semibold text-white mb-3">{s.title}</h2>
            <p className="text-neutral-400 leading-[1.8]">{s.content}</p>
          </section>
        ))}
      </div>
      {project.images && project.images.length > 1 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">{ui.gallery}</h2>
          <Gallery images={project.images} title={project.title} />
        </section>
      )}
      {videos.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">{ui.video}</h2>
          <div className="space-y-6">
            {videos.map((src, i) => (
              <video key={i} src={assetPath(src)} controls preload="none" className="w-full rounded-2xl bg-black" playsInline />
            ))}
          </div>
        </section>
      )}
      <div className="mt-16">
        <Link href="/projects" className="px-6 py-3 rounded-md border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">{ui.allProjects}</Link>
      </div>
    </main>
  );
}
