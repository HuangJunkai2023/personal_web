"use client";

import { useState } from "react";
import { useLang } from "@/context/LangContext";
import { assetPath } from "@/lib/assetPath";
import Icon from "./Icon";

// Frames and H.264 copies in public/playback use the original filename stem.
type Recording = { en: string; zh: string; converted?: boolean };
const recordings: Record<string, Recording> = {
  ego2skill: { en: "Carton transfer", zh: "纸箱搬运" },
  "ego2skill-move": { en: "Moved object", zh: "目标移位" },
  "ego2skill-miss": { en: "Miss and retry", zh: "抓空重试" },
  "ego2skill-block": { en: "Blocked target", zh: "落点被占" },
  "Screenrecorder-2025-05-24-18-17-56-313": { en: "Match footage", zh: "比赛录像", converted: true },
  VID_20250423_233416: { en: "Arm control", zh: "机械臂控制", converted: true },
  VID_20250428_200106: { en: "Ore handling", zh: "矿石搬运" },
  家务机器人demo: { en: "Pick and place", zh: "抓取放置" },
  VID_20260430_143533: { en: "Teleoperation", zh: "遥操作示教", converted: true },
  螺母: { en: "Nut placement", zh: "螺母放置" },
  Video_1763047404965: { en: "π₀ on hardware · 8×", zh: "π₀ 真机演示 · 8 倍速" },
  "1775487820166_COMPRESSED": { en: "Vehicle test", zh: "小车测试", converted: true },
  "1775659923185_COMPRESSED": { en: "RC car", zh: "遥控小车", converted: true },
  VID_20260426_185456: { en: "Pen plotter", zh: "写字机", converted: true },
};

function recording(original: string) {
  const stem = original.slice(original.lastIndexOf("/") + 1, -4);
  const info = recordings[decodeURIComponent(stem)];
  const base = assetPath(`/playback/${stem}`);
  return {
    info, original: assetPath(original),
    src: info?.converted ? base + ".mp4" : assetPath(original),
    poster: info ? base + ".webp" : undefined,
  };
}

export default function ProjectVideos({ sources }: { sources: string[] }) {
  const [index, setIndex] = useState(0);
  const { lang } = useLang();
  const videos = sources.map(recording);
  const selected = videos[index];
  const label = (i: number) => videos[i].info?.[lang] ?? `${lang === "zh" ? "视频" : "Video"} ${i + 1}`;
  return (
    <section className={sources[0].endsWith("/ego2skill.mp4") ? "project-media simulation" : "project-media"} aria-label={lang === "zh" ? "项目视频" : "Project videos"}>
      <video key={selected.src} src={selected.src} poster={selected.poster} controls preload="metadata"
        aria-label={label(index)} playsInline className="w-full rounded-xl bg-black" />
      <div className="recordings">
        {videos.length > 1 ? videos.map((item, i) => (
          <button key={item.src} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {label(i)}
          </button>
        )) : <span>{label(0)}</span>}
        <a href={selected.original} download>{lang === "zh" ? "下载原片" : "Download original"} <Icon name="down" size={15} /></a>
      </div>
      {selected.original.endsWith("/demos/ego2skill.mp4") && (
        <p className="text-sm text-[var(--soft)]">{lang === "zh"
          ? "RUABench 仿真 · 布局 06，C 组，决策时暂停计时。片段以原速展示纸箱搬运。"
          : "RUABench simulation · Layout 06, group C. The clock paused during decisions. This excerpt shows the carton transfer at simulation speed."}</p>
      )}
    </section>
  );
}
