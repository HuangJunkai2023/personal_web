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

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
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
    <motion.article className={project.spotlight ? "project-card spotlight" : "project-card"} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 80px 0px" }}
      transition={{ delay: (index % 2) * 0.07, duration: 0.4 }}
      onPointerEnter={event => {
        if (!clip || event.pointerType !== "mouse" ||
          !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
        delay.current = window.setTimeout(() => setPreview(true), 180);
      }}
      onPointerLeave={stopPreview}>
      {project.image && (
        <div className="cover">
          <Image src={project.image} alt="" fill sizes="(max-width: 700px) 90vw, (max-width: 1400px) 44vw, 620px" />
          {preview && (
            <video src={assetPath(`/demos/${project.slug}.mp4`)} aria-hidden="true"
              autoPlay muted playsInline onPlaying={e => e.currentTarget.classList.add("playing")}
              onEnded={stopPreview} onError={stopPreview} />
          )}
          {clip && <DemoButton clip={clip} onOpen={stopPreview} />}
        </div>
      )}
      <Link className="project" href={`/projects/${project.slug}`}>
        <p className="category">{project.category}{project.spotlight && (lang === "zh" ? " · 仿真" : " · Simulation")}</p>
        <h3>{project.title} <Icon name="diagonal" size={22} /></h3>
        <p className="summary">{project.description}</p>
        <ul>{project.tags.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>
      </Link>
    </motion.article>
  );
}
