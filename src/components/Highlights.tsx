import Link from "next/link";
import { useLang } from "@/context/LangContext";
import Icon from "./Icon";

const highlights = [
  {
    icon: "trophy", section: "awards",
    en: ["National First Prize", "RoboMaster 2025 · Infantry"],
    zh: ["全国一等奖", "RoboMaster 2025 · 步兵竞技奖"],
  },
  {
    icon: "chip", section: "experience",
    en: ["Embodied AI Research", "SenseTime × West China Hospital"],
    zh: ["具身智能科研助理", "商汤科技 × 华西医院联合实验室"],
  },
  {
    icon: "papers", section: "research",
    en: ["Two Publications", "EI conference · MICCAI workshop"],
    zh: ["两篇学术论文", "EI 会议一作 · MICCAI Workshop 四作"],
  },
] as const;

export default function Highlights() {
  const { lang } = useLang();
  return (
    <div className="milestones">
      <ul className="wrap">
        {highlights.map(item => (
          <li key={item.section}>
            <Link href={`/about#${item.section}`}>
              <Icon name={item.icon} size={30} />
              <div><strong>{item[lang][0]}</strong><p>{item[lang][1]}</p></div>
              <Icon name="diagonal" size={15} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
