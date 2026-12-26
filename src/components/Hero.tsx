"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLang } from "@/context/LangContext";
import { siteConfig } from "@/data/site";
import { siteConfigZh } from "@/data/site.zh";
import { t } from "@/data/translations";
import Arm from "./Arm";
import DemoButton from "./DemoButton";
import Icon from "./Icon";

const spring = { stiffness: 85, damping: 20 };

export default function Hero() {
  const { lang } = useLang();
  const { hero } = t[lang];
  const site = lang === "zh" ? siteConfigZh : siteConfig;
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, spring);
  const y = useSpring(targetY, spring);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end start"] });

  // The grid, mechanical assembly and foreground marks move at different depths.
  const gridX = useTransform(x, value => -value * 18);
  const gridY = useTransform(() => scrollYProgress.get() * 105 - y.get() * 12);
  const armX = useTransform(x, value => value * 7);
  const armY = useTransform(() => scrollYProgress.get() * 46 + y.get() * 4);
  const tilt = useTransform(x, value => value * 1.5);

  return (
    <section className="hero">
      <div className="hero-stage" ref={stage}
        onPointerMove={event => {
          if (reduced || event.pointerType !== "mouse") return;
          const box = event.currentTarget.getBoundingClientRect();
          targetX.set(2 * (event.clientX - box.left) / box.width - 1);
          targetY.set(2 * (event.clientY - box.top) / box.height - 1);
        }}
        onPointerLeave={() => { targetX.set(0); targetY.set(0); }}>
        <motion.div className="draft-grid" aria-hidden="true"
          style={reduced ? undefined : { x: gridX, y: gridY }} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <p className="eyebrow">{hero.badge}</p>
            <h1>{site.name}<span>.</span></h1>
            <p className="bio">{hero.intro}</p>
            <div className="hero-actions">
              <Link className="button primary" href="/projects">{hero.viewProjects}<Icon name="diagonal" size={17} /></Link>
              <DemoButton />
            </div>
          </div>
          <a href="#featured" className="scroll-cue"><Icon name="down" size={17} />{hero.scroll}</a>
        </div>
        <motion.div className="arm" style={reduced ? undefined : {
          x: armX, y: armY, transformPerspective: 1300, rotateY: tilt,
        }}>
          <Arm />
        </motion.div>
      </div>
    </section>
  );
}
