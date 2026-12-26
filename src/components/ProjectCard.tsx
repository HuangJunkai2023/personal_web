"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/context/LangContext";
import { previews } from "@/data/demos";
import type { Project } from "@/data/projects";
import { assetPath } from "@/lib/assetPath";
import DemoButton from "./DemoButton";
import Icon from "./Icon";

type Props = { project: Project; index?: number; featured?: boolean };

export default function ProjectCard({ project, index = 0, featured = false }: Props) {
  const feature = featured ? project.featured : undefined;
  const image = feature?.image ?? project.image;
  const spotlight = project.spotlight && !featured;
  const { lang } = useLang();
  const clip = previews.find(item => item.slug === project.slug);
  const [preview, setPreview] = useState(false);
  const delay = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(delay.current), []);

  function stopPreview() {
    window.clearTimeout(delay.current);
    setPreview(false);
  }

  return (
    <motion.article data-project={project.slug} className={spotlight ? "project-card spotlight" : "project-card"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 80px 0px" }}
      transition={{ delay: (featured ? index : index % 2) * 0.07, duration: 0.4 }}
      onPointerEnter={event => {
        if (!clip || event.pointerType !== "mouse" ||
          !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
        delay.current = window.setTimeout(() => setPreview(true), 180);
      }}
      onPointerLeave={stopPreview}>
      {image && (
        <div className="cover">
          <Image src={image} alt="" fill sizes={featured
            ? "(max-width: 800px) 90vw, (max-width: 1440px) 28vw, 400px"
            : "(max-width: 840px) 90vw, (max-width: 1400px) 44vw, 620px"} />
          {preview && (
            <video src={assetPath(`/demos/${project.slug}.mp4`)} aria-hidden="true"
              autoPlay muted playsInline onPlaying={e => e.currentTarget.classList.add("playing")}
              onEnded={stopPreview} onError={stopPreview} />
          )}
          {clip && <DemoButton clip={clip} onOpen={stopPreview} />}
        </div>
      )}
      <Link className="project" href={`/projects/${project.slug}`}>
        <p className="category">{feature?.category ?? project.category}{spotlight && (lang === "zh" ? " · 仿真" : " · Simulation")}</p>
        <h3>{feature?.title ?? project.title} <Icon name="diagonal" size={22} /></h3>
        <p className="summary">{feature?.description ?? project.description}</p>
        {!featured && <ul>{project.tags.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>}
      </Link>
    </motion.article>
  );
}
