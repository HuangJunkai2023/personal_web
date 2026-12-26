import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LangContext";
import Icon from "./Icon";

export default function Arm() {
  const { lang } = useLang();
  const zh = lang === "zh";

  return (
    <>
      <Image src="/arm.webp" width={1536} height={1024} alt="" preload />
      <svg aria-hidden="true" viewBox="0 0 1536 1024" className="draft" fill="none">
        <defs>
          <linearGradient id="scan" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#ff742b" stopOpacity="0" />
            <stop offset="1" stopColor="#ff742b" stopOpacity=".28" />
          </linearGradient>
          <clipPath id="machinery">
            <path d="M181 820 212 716 277 642 353 485 Q357 405 494 362 L993 119 Q1370 -94 1375 308 L1240 766 1280 870 1280 980 1317 1024H956L990 974 982 856 1150 370 1086 318 624 488 490 527 372 719 244 846 324 685Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#machinery)">
          <g className="scan">
            <rect width="1536" height="100" fill="url(#scan)" />
            <path d="M0 100H1536" stroke="#ff823e" strokeWidth="3" />
          </g>
        </g>
        <g stroke="currentColor" strokeWidth="1.25">
          <circle cx="1248" cy="207" r="184" strokeDasharray="5 9" />
          <circle cx="560" cy="437" r="164" strokeDasharray="4 9" />
          <circle cx="560" cy="437" r="181" strokeDasharray="2 24" strokeWidth="7" />
          <path d="M560 232v44m0 325v46M356 437h40m328 0h40M1248 3v39m0 325v48m-205-208h40m330 0h41" />
          <path d="M195 170h24m-12-12v24m550 666h24m-12-12v24m631-173h24m-12-12v24" />
        </g>
        <g className="dial" stroke="var(--accent)" strokeWidth="3">
          <circle cx="560" cy="437" r="164" strokeDasharray="140 890"/>
          <circle cx="560" cy="437" r="164" strokeDasharray="60 970" strokeDashoffset="-515"/>
        </g>
        <g stroke="currentColor" strokeWidth="1.5">
          <path d="M560 437 420 255H268" />
          <path d="m331 698 93 93h184" />
        </g>
      </svg>
      <Link className="annotation motion-control" href="/projects/robomaster-engineer">
        <span className="pin" />
        <span className="annotation-label">{zh ? "运动控制" : "Motion control"} <Icon name="diagonal" size={12} /></span>
      </Link>
      <Link className="annotation manipulation" href="/projects/embodied-ai-housework-robot">
        <span className="pin" />
        <span className="annotation-label">{zh ? "机器人抓取" : "Robot grasping"} <Icon name="diagonal" size={12} /></span>
      </Link>
    </>
  );
}
