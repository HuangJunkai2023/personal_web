"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/context/LangContext";
import { siteConfig } from "@/data/site";
import { t } from "@/data/translations";
import { assetPath } from "@/lib/assetPath";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import styles from "./ResumeMenu.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<"navigation" | "resumes" | null>(null);
  const navigationOpen = open === "navigation";
  const resumesOpen = open === "resumes";
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const resume = useRef<HTMLButtonElement>(null);
  const { lang, toggle } = useLang();
  const n = t[lang].nav;
  const contact = t[lang].contact;
  const resumes = [
    { file: "/resume-robotics.pdf", label: contact.resumeRobotics },
    { file: "/resume-embedded.pdf", label: contact.resumeEmbedded },
  ];
  const links = [
    { href: "/", label: n.home },
    { href: "/projects", label: n.projects },
    { href: "/about", label: n.about },
    { href: "/life", label: n.life },
    { href: "/contact", label: n.contact },
  ];

  useEffect(() => {
    if (!open) return;
    function dismiss(e: PointerEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) setOpen(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <header ref={header} className="masthead" onKeyDown={(e) => {
      if (open && e.key === "Escape") {
        setOpen(null);
        (resumesOpen ? resume : menu).current?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
    }}>
      <div className="wrap navigation">
        <Link href="/" aria-label={siteConfig.name} onClick={() => setOpen(null)}>
          <svg aria-hidden="true" width="56" height="30" viewBox="0 0 56 30" fill="currentColor">
            <path d="M15 2h8l-5 18q-2 8-10 8H0l2-7h5q3 0 4-3zM27 2h8l-2.6 9.4H41L43.6 2h8l-7 26h-8l2.6-9.7h-8.6L28 28h-8z"/>
            <path d="M49.5 21H56l-2 7h-6.5z" fill="var(--brand)"/>
          </svg>
        </Link>
        <div className={`nav-actions ${styles.actions}`}>
          <a href={siteConfig.contact.github} title="GitHub" aria-label="GitHub" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(null)}>
            <Icon name="github" size={21} />
          </a>
          <ThemeToggle onToggle={() => setOpen(null)} />
          <button onClick={() => { setOpen(null); toggle(); }} className="language" lang={lang === "en" ? "zh" : "en"}>
            <Icon name="globe" size={17} />{lang === "en" ? "中文" : "EN"}
          </button>
          <div onBlur={e => {
            if (resumesOpen && !e.currentTarget.contains(e.relatedTarget)) setOpen(null);
          }}>
            <button ref={resume} className={styles.trigger} aria-expanded={resumesOpen}
              aria-controls="resumes" onClick={() => setOpen(resumesOpen ? null : "resumes")}>
              {contact.resumeTitle}
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <ul id="resumes" className={styles.list} hidden={!resumesOpen}>
              {resumesOpen && resumes.map(({ file, label }) => (
                <li key={file}>
                  <a href={assetPath(file)} download onClick={() => {
                    setOpen(null);
                    resume.current?.focus();
                  }}>
                    <span>{label}<small>{lang === "zh" ? "中文 PDF" : "PDF in Chinese"}</small></span>
                    <Icon name="down" size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <button ref={menu} className="menu-toggle" onClick={() => setOpen(navigationOpen ? null : "navigation")}
            aria-expanded={navigationOpen} aria-controls="navigation" aria-label={lang === "en" ? "Menu" : "菜单"}>
            <Icon name={navigationOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
        <nav className={`nav-links ${styles.links}`} data-open={navigationOpen} id="navigation">
          {links.map(({ href, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
            return (
              <Link key={href} href={href} onClick={() => setOpen(null)}
                aria-current={active ? "page" : undefined}>{label}</Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
