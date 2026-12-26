"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import EgoResults from "@/components/EgoResults";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";
import ProjectVideos from "@/components/ProjectVideos";
import { useLang } from "@/context/LangContext";
import { demoRepo, demoSite } from "@/data/ego2skill";
import { projects } from "@/data/projects";
import { projectsZh } from "@/data/projects.zh";
import { t } from "@/data/translations";
import styles from "./detail.module.css";

export default function ProjectDetail({ slug }: { slug: string }) {
  const { lang } = useLang();
  const zh = lang === "zh";
  const ui = t[lang].projects;
  const allProjects = zh ? projectsZh : projects;
  const index = allProjects.findIndex(p => p.slug === slug);
  const project = allProjects[index] ?? projects.find(p => p.slug === slug);
  if (!project) notFound();
  const next = allProjects[(index + 1) % allProjects.length];
  const ego = slug === "ego2skill";
  const sections = [
    { title: ui.background, content: project.details.background },
    { title: ui.work, content: project.details.work },
    { title: ui.challenges, content: project.details.challenges },
    { title: ego ? (zh ? "RUABench 测试范围" : "RUABench scope") : ui.takeaways, content: project.details.takeaways },
  ];
  const videos = [...(project.video ? [project.video] : []), ...(project.videos ?? [])];

  return (
    <main className={`wrap ${styles.detail}`}>
      <Link href="/projects" className={styles.back}>{ui.back}</Link>
      <div className={styles.lead}>
        <div>
          <div className={styles.meta}>
            <span>{project.category}{ego && (zh ? " · 仿真" : " · Simulation")}</span>
            {project.period && <span>{project.period}</span>}
          </div>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <ul className={styles.tags}>
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          {ego && (
            <div className={styles.actions}>
              <a href={`${demoSite}?lang=${lang}&wall=3#demos`} target="_blank" rel="noopener noreferrer">
                {zh ? "互动演示" : "Interactive demo"} <Icon name="diagonal" size={15} />
              </a>
              <a href={demoRepo} target="_blank" rel="noopener noreferrer">
                <Icon name="github" /> GitHub <Icon name="diagonal" size={14} />
              </a>
            </div>
          )}
        </div>
        {videos.length ? (
          <ProjectVideos key={slug} sources={videos} />
        ) : project.image && (
          <div className={styles.cover}>
            <Image src={project.image} sizes="(max-width: 900px) 90vw, 600px" alt={project.title} fill className="object-cover" />
          </div>
        )}
      </div>
      {ego && <EgoResults />}
      <div className={styles.story}>
        {sections.map((s, i) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <div>
              <p>{s.content}</p>
              {ego && i === sections.length - 1 && (
                <div className={styles.sources}>
                  <a href={`${demoSite}?lang=${lang}#benchmark`} target="_blank" rel="noopener noreferrer">{zh ? "首轮 90 次试验" : "Initial 90 trials"} ↗</a>
                  <a href={`${demoSite}?lang=${lang}&run=recover#complete`} target="_blank" rel="noopener noreferrer">{zh ? "双包裹回放" : "Two-parcel replay"} ↗</a>
                  <a href={`${demoSite}credits.html?lang=${lang}`} target="_blank" rel="noopener noreferrer">{zh ? "场景与机器人署名" : "Scene and robot credits"} ↗</a>
                  <a href={`${demoRepo}#credits`} target="_blank" rel="noopener noreferrer">{zh ? "数据与素材来源" : "Data and assets"} ↗</a>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
      {project.images && project.images.length > 1 && (
        <section className={styles.gallery}>
          <h2>{ui.gallery} <span>{String(project.images.length).padStart(2, "0")}</span></h2>
          <Gallery images={project.images} title={project.title} />
        </section>
      )}
      <nav className={styles.more} aria-label={zh ? "浏览项目" : "Browse projects"}>
        <Link href="/projects" className={styles.back}>{ui.allProjects}</Link>
        <Link href={`/projects/${next.slug}`} className={styles.next}>
          <span>{zh ? "下一个项目" : "Next project"}</span>
          <strong>{next.title} <Icon name="arrow" size={23} /></strong>
        </Link>
      </nav>
    </main>
  );
}
