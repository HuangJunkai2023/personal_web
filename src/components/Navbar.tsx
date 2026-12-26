"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useLang } from "@/context/LangContext";
import { siteConfig } from "@/data/site";
import { t } from "@/data/translations";
import Icon from "./Icon";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const { lang, toggle } = useLang();
  const n = t[lang].nav;
  const links = [
    { href: "/", label: n.home },
    { href: "/projects", label: n.projects },
    { href: "/about", label: n.about },
    { href: "/life", label: n.life },
    { href: "/contact", label: n.contact },
  ];

  return (
    <header className="masthead" onKeyDown={(e) => {
      if (open && e.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap navigation">
        <Link href="/" aria-label={siteConfig.name} onClick={() => setOpen(false)}>
          <svg aria-hidden="true" width="56" height="30" viewBox="0 0 56 30" fill="currentColor">
            <path d="M15 2h8l-5 18q-2 8-10 8H0l2-7h5q3 0 4-3zM27 2h8l-2.6 9.4H41L43.6 2h8l-7 26h-8l2.6-9.7h-8.6L28 28h-8z"/>
            <path d="M49.5 21H56l-2 7h-6.5z" fill="var(--accent)"/>
          </svg>
        </Link>
        <div className="nav-actions">
          <a href={siteConfig.contact.github} title="GitHub" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={21} />
          </a>
          <button onClick={toggle} className="language" lang={lang === "en" ? "zh" : "en"}>
            <Icon name="globe" size={17} />{lang === "en" ? "中文" : "EN"}
          </button>
          <button ref={menu} className="menu-toggle" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="navigation" aria-label={lang === "en" ? "Menu" : "菜单"}>
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
        <nav className="nav-links" data-open={open} id="navigation">
          {links.map(({ href, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}>{label}</Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
