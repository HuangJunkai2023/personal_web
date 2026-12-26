"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/context/LangContext";
import { t } from "@/data/translations";
import { siteConfig } from "@/data/site";
import { siteConfigZh } from "@/data/site.zh";
import { projects } from "@/data/projects";
import { projectsZh } from "@/data/projects.zh";
import { hobbies } from "@/data/hobbies";
import { hobbiesZh } from "@/data/hobbies.zh";
import Arm from "@/components/Arm";
import Icon from "@/components/Icon";
import ProjectCard from "@/components/ProjectCard";
import "./home.css";

export default function Home() {
  const { lang } = useLang();
  const { hero, home } = t[lang];
  const zh = lang === "zh";
  const site = zh ? siteConfigZh : siteConfig;
  const featured = (zh ? projectsZh : projects).filter(p => p.featured);
  const interests = (zh ? hobbiesZh : hobbies).slice(0, 3);

  return (
    <main>
      <section className="hero">
        <div className="hero-stage">
          <Arm />
          <div className="wrap hero-body">
            <div className="hero-copy">
              <p className="eyebrow">{hero.badge}</p>
              <h1>{site.name}<span>.</span></h1>
              <p className="bio">{hero.intro}</p>
              <div className="hero-actions">
                <Link className="button primary" href="/projects">{hero.viewProjects}<Icon name="diagonal" size={17} /></Link>
                <Link className="button" href="/about"><Icon name="person" size={17} />{hero.aboutMe}</Link>
              </div>
            </div>
            <a href="#featured" className="scroll-cue"><Icon name="down" size={17} />{hero.scroll}</a>
          </div>
        </div>
      </section>
      <section className="wrap showcase" id="featured">
        <div className="section-head">
          <h2>{home.featuredTitle}</h2>
          <Link href="/projects">{home.viewAll} <Icon name="arrow" /></Link>
        </div>
        <div className="projects-grid">
          {featured.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </section>
      <section className="wrap showcase">
        <div className="section-head">
          <h2>{home.lifeTitle}</h2>
          <Link href="/life">{home.seeMore} <Icon name="arrow" /></Link>
        </div>
        <div className="interests">
          {interests.map(hobby => (
            <Link key={hobby.id} href={`/life#${hobby.id}`}>
              {hobby.images?.[0] && <Image src={hobby.images[0]} alt="" fill sizes="(max-width: 700px) 90vw, 30vw" />}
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
