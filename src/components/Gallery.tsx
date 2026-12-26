"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/context/LangContext";
import { assetPath } from "@/lib/assetPath";
import Icon from "./Icon";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const { lang } = useLang();
  const zh = lang === "zh";

  function step(delta: number) {
    setIndex(current => current === null ? null : (current + delta + images.length) % images.length);
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((src, i) => (
          <button key={i} className="aspect-[4/3] relative rounded-xl overflow-hidden bg-neutral-800 group cursor-zoom-in"
            aria-haspopup="dialog" onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}>
            <Image src={src} sizes="(max-width: 768px) 42vw, 280px" alt={`${title} ${i + 1}`} fill
              className="object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label={title} onClose={() => setIndex(null)}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}>
        <div className="flex justify-between items-center gap-4">
          <span className="truncate text-sm">{title}</span>
          <button onClick={() => dialog.current?.close()} aria-label={zh ? "关闭" : "Close"}>
            <Icon name="close" size={22} />
          </button>
        </div>
        {index !== null && (
          <>
            <div className="relative h-[68dvh]">
              <Image key={images[index]} fill src={images[index]} alt={`${title} ${index + 1}`} sizes="100vw" className="object-contain" />
            </div>
            <div className="flex justify-center items-center gap-3 mt-3 text-sm">
              <button onClick={() => step(-1)} aria-label={zh ? "上一张" : "Previous"} className="rotate-180">
                <Icon name="arrow" size={22} />
              </button>
              <span aria-live="polite" className="font-mono text-center w-20">{index + 1} / {images.length}</span>
              <button onClick={() => step(1)} aria-label={zh ? "下一张" : "Next"}>
                <Icon name="arrow" size={22} />
              </button>
              <a href={assetPath(images[index])} target="_blank" rel="noopener noreferrer">
                {zh ? "查看原图" : "Original"} <Icon name="diagonal" size={14} />
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
