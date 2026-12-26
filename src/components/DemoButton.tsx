"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useLang } from "@/context/LangContext";
import { chapters, chapterSeconds, timecode, type Chapter } from "@/data/demos";
import { assetPath } from "@/lib/assetPath";
import Icon from "./Icon";
import styles from "./DemoButton.module.css";

type Props = { clip?: Chapter; onOpen?: () => void };

export default function DemoButton({ clip, onOpen }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { lang } = useLang();
  const zh = lang === "zh";
  const label = clip ? (zh ? "演示" : "Demo") : (zh ? "实机演示" : "Watch Reel");

  return (
    <>
      <button className={clip ? styles.clip : `button ${styles.reel}`}
        aria-label={clip ? `${label} · ${clip[lang].name}` : label}
        aria-haspopup="dialog"
        onClick={() => {
          onOpen?.();
          dialog.current?.showModal();
          setOpen(true);
        }}>
        <Icon name="play" size={clip ? 14 : 18} />
        {label}
        {!clip && <span>{timecode(chapterSeconds * chapters.length)}</span>}
      </button>
      <dialog ref={dialog} className={styles.player} aria-label={label}
        onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {open && <Player clip={clip} close={() => dialog.current?.close()} />}
      </dialog>
    </>
  );
}

function Player({ clip, close }: { clip?: Chapter; close: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const { lang } = useLang();
  const zh = lang === "zh";
  const chapter = clip ?? chapters[index];
  const source = assetPath(`/demos/${clip?.slug ?? "reel"}.mp4`);

  function jump(i: number) {
    if (!video.current) return;
    setIndex(i);
    video.current.currentTime = i * chapterSeconds;
    video.current.play().catch(() => { /* The native play control remains available. */ });
  }

  return (
    <div className={styles.content}>
      <div className={styles.bar}>
        <p>{clip ? clip[lang].name : zh ? "机器人实机演示" : "Robotics reel"}</p>
        <button aria-label={zh ? "关闭" : "Close"} onClick={close}><Icon name="close" size={22} /></button>
      </div>
      {failed ? (
        <a href={source} download>{zh ? "下载视频" : "Download video"} ↓</a>
      ) : (
        <video ref={video} src={source} autoPlay muted controls playsInline
          aria-label={chapter[lang].caption} onError={() => setFailed(true)}
          onTimeUpdate={event => {
            if (!clip) setIndex(Math.min(chapters.length - 1, Math.floor(event.currentTarget.currentTime / chapterSeconds)));
          }} />
      )}
      {!clip && !failed && (
        <div className={styles.chapters}>
          {chapters.map((item, i) => (
            <button key={item.slug} aria-current={index === i ? "step" : undefined} onClick={() => jump(i)}>
              <span>{timecode(i * chapterSeconds)}</span> {item[lang].name}
            </button>
          ))}
        </div>
      )}
      <div className={styles.caption}>
        <p>{chapter[lang].caption}</p>
        <Link href={`/projects/${chapter.slug}`} onClick={close}>
          {zh ? "项目详情" : "View project"} <Icon name="diagonal" size={15} />
        </Link>
      </div>
    </div>
  );
}
