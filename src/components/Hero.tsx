"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useLang } from "@/context/LangContext";
import { siteConfig } from "@/data/site";
import { siteConfigZh } from "@/data/site.zh";
import { t } from "@/data/translations";
import DemoButton from "./DemoButton";
import Icon from "./Icon";

const photos = [
  {
    slug: "robomaster-infantry",
    src: "/projects/robomaster_infantry/1780125617792.jpg",
    en: "RoboMaster · Infantry", zh: "RoboMaster · 嵌入式电控",
  },
  {
    slug: "embodied-ai-housework-robot",
    src: encodeURI("/projects/具身智能家务机器人 华西精创医疗科技有限公司（商汤科技-华西医院联合实验室）/MVIMG_20260428_172105.jpg"),
    en: "Robot teleoperation", zh: "机器人学习 · 遥操作示教",
  },
  {
    slug: "robomaster-engineer",
    src: "/projects/robomaster_engineer/IMG_8522.jpg",
    en: "Seven-axis robot arm", zh: "RoboMaster · 七轴机械臂",
  },
];

function ProjectPhotos() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const [current, setCurrent] = useState(0);
  const start = useRef<number | null>(null);
  const active = photos[current];
  const step = (amount: number) => setCurrent(i => (i + amount + photos.length) % photos.length);

  return (
    <div className="photo-stage" role="group" aria-label={zh ? "项目实拍" : "Project photography"}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className="photo-frame">
        <Link href={`/projects/${active.slug}`} className="photo-link" draggable={false}
          onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
          onTouchCancel={() => { start.current = null; }}
          onTouchEnd={e => {
            if (start.current === null) return;
            const dx = e.changedTouches[0].clientX - start.current;
            if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
            start.current = null;
          }}>
          {photos.map((photo, i) => (
            <Image key={photo.slug} className={current === i ? "current" : ""} src={photo.src} alt=""
              fill sizes="(max-width: 800px) 90vw, (max-width: 1440px) 44vw, 640px" preload={i === 0} />
          ))}
          <span className="photo-index" aria-hidden="true">
            {String(current + 1).padStart(2, "0")}
            {photos.map((photo, i) => <i key={photo.slug} className={current === i ? "on" : ""} />)}
            {String(photos.length).padStart(2, "0")}
          </span>
          <span className="photo-name" aria-live="polite" aria-atomic="true">
            <span key={active.slug}>{active[lang]} <Icon name="diagonal" size={15} /></span>
          </span>
        </Link>
        <div className="photo-controls">
          <button aria-label={zh ? "上一张" : "Previous photo"} onClick={() => step(-1)}><Icon name="arrow" /></button>
          <button aria-label={zh ? "下一张" : "Next photo"} onClick={() => step(1)}><Icon name="arrow" /></button>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const { hero } = t[lang];
  const zh = lang === "zh";
  return (
    <section className="hero">
      <div className="wrap hero-body">
        <div className="hero-copy">
          <p className="eyebrow">{hero.badge}</p>
          <div className="identity">
            <h1>{zh ? siteConfigZh.name : siteConfig.name}<span>.</span></h1>
            {zh && <p lang="en">{siteConfig.name}</p>}
          </div>
          <p className="bio">{hero.intro}</p>
          <div className="hero-actions">
            <Link className="button primary" href="/projects">{hero.viewProjects}<Icon name="diagonal" size={17} /></Link>
            <DemoButton />
          </div>
        </div>
        <ProjectPhotos />
      </div>
    </section>
  );
}
