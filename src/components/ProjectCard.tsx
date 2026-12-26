"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import Icon from "./Icon";

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 80px 0px" }}
      transition={{ delay: (index % 2) * 0.07, duration: 0.4 }}>
      <Link className="project" href={`/projects/${project.slug}`}>
        {project.image && (
          <div className="cover">
            <Image src={project.image} alt="" fill sizes="(max-width: 700px) 90vw, (max-width: 1400px) 44vw, 620px" />
          </div>
        )}
        <p className="category">{project.category}</p>
        <h3>{project.title} <Icon name="diagonal" size={22} /></h3>
        <p className="summary">{project.description}</p>
        <ul>{project.tags.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>
      </Link>
    </motion.article>
  );
}
