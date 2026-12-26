"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/context/LangContext";
import imageLoader from "@/lib/imageLoader";
import { t } from "@/data/translations";
import { projects } from "@/data/projects";
import { projectsZh } from "@/data/projects.zh";
import { hobbies } from "@/data/hobbies";
import { hobbiesZh } from "@/data/hobbies.zh";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Icon from "@/components/Icon";
import ProjectCard from "@/components/ProjectCard";
import "./home.css";

export default function Home() {
  const { lang } = useLang();
  const { home } = t[lang];
  const zh = lang === "zh";
  const featured = (zh ? projectsZh : projects)
    .filter(p => p.featured)
    .sort((a, b) => (a.featured?.order ?? 0) - (b.featured?.order ?? 0));
  const interests = (zh ? hobbiesZh : hobbies).slice(0, 3);

  return (
    <main>
      <Hero />
      <section className="wrap showcase" id="featured">
        <div className="section-head">
          <h2>{home.featuredTitle}</h2>
          <Link href="/projects">{home.viewAll} <Icon name="arrow" /></Link>
        </div>
        <div className="projects-grid selections">
          {featured.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} featured />)}
        </div>
      </section>
      <Highlights />
      <section className="wrap showcase">
        <div className="section-head">
          <h2>{home.lifeTitle}</h2>
          <Link href="/life">{home.seeMore} <Icon name="arrow" /></Link>
        </div>
        <div className="interests">
          {interests.map(hobby => (
            <Link key={hobby.id} href={`/life#${hobby.id}`}>
              {hobby.images?.[0] && <Image unoptimized src={imageLoader({ src: hobby.images[0], width: 480 })} alt="" fill />}
              <span>{hobby.title}<Icon name="diagonal" size={20} /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap connect">
        <h2>{home.ctaTitle}</h2>
        <Link href="/contact" className="button primary">{home.ctaBtn}<Icon name="diagonal" size={17} /></Link>
      </section>
    </main>
  );
}
