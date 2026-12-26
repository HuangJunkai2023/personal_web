"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import SectionTitle from "@/components/SectionTitle";
import { useLang } from "@/context/LangContext";
import { siteConfig } from "@/data/site";
import { t } from "@/data/translations";
import { assetPath } from "@/lib/assetPath";
import styles from "./contact.module.css";

const { email, github } = siteConfig.contact;

export default function ContactPage() {
  const { lang } = useLang();
  const zh = lang === "zh";
  const ui = t[lang].contact;
  const address = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const copied = status === "copied";
  const resumes = [
    { file: "/resume-embedded.pdf", label: ui.resumeEmbedded, icon: "chip" },
    { file: "/resume-robotics.pdf", label: ui.resumeRobotics, icon: "papers" },
  ] as const;

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyEmail() {
    if (status === "copying") return;
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Leave just the address selected when clipboard access is unavailable.
      if (!address.current) return;
      window.getSelection()?.selectAllChildren(address.current);
      setStatus("error");
    }
  }

  return (
    <main className={`wrap ${styles.contact}`}>
      <SectionTitle title={ui.title} subtitle={zh
        ? "欢迎来信交流机器人研究、嵌入式开发或项目合作。"
        : "Email me about robotics research, embedded systems or a project you’d like to build together."} />

      <div className={styles.channels}>
        <div>
          <p className={styles.label}>{zh ? "电子邮箱" : "Email"}</p>
          <a className={styles.email} href={`mailto:${email}`}>
            <span ref={address}>{email}</span> <Icon name="diagonal" size={23} />
          </a>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={copyEmail} aria-live="polite" aria-atomic="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {copied ? <path d="m4 12 5 5L20 6" /> : <>
                <rect x="9" y="9" width="12" height="12" rx="2" />
                <path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" />
              </>}
            </svg>
            {copied ? (zh ? "已复制" : "Copied") : (zh ? "复制邮箱" : "Copy email")}
          </button>
          <a href={github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={19} /> GitHub <Icon name="diagonal" size={14} />
          </a>
        </div>
        {status === "error" && <p role="alert" className={styles.error}>
          {zh ? "浏览器未能复制邮箱，请手动复制上方地址。" : "Couldn’t copy automatically. Please copy the address above."}
        </p>}
      </div>

      <section className={styles.resumes}>
        <h2>{ui.resumeTitle}</h2>
        <div className={styles.files}>
          {resumes.map(({ file, label, icon }) => (
            <a key={file} href={assetPath(file)} download>
              <Icon name={icon} size={25} />
              <span>{label}<small>{zh ? "下载中文 PDF" : "Download PDF in Chinese"}</small></span>
              <Icon name="down" size={19} />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
