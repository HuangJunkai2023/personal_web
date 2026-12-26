"use client";

import { siteConfig } from "@/data/site";
import { useLang } from "@/context/LangContext";
import Icon from "./Icon";

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <a href={siteConfig.contact.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="diagonal" size={13} /></a>
        <a href={`mailto:${siteConfig.contact.email}`}>{lang === "zh" ? "邮箱" : "Email"} <Icon name="diagonal" size={13} /></a>
      </div>
    </footer>
  );
}
