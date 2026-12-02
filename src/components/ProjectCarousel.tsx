"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectMedia } from "@/data/projects";

interface ProjectCarouselProps {
  media: ProjectMedia[];
  title: string;
  /** largura de cada item da faixa (classe do Tailwind) */
  itemWidth?: string;
  priority?: boolean;
}

function formatSeconds(total: number) {
  const m = Math.floor(total / 60);
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

/**
 * Faixa de vídeos e telas em pé (9:16), lado a lado.
 * Rola com as setas, com o dedo ou com o teclado. Só um vídeo toca por vez.
 */
export default function ProjectCarousel({
  media,
  title,
  itemWidth = "w-[min(68vw,248px)]",
  priority = false,
}: ProjectCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft < 8);
    setAtEnd(t.scrollLeft + t.clientWidth > t.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const t = trackRef.current;
    const first = t?.firstElementChild as HTMLElement | null;
    if (!t || !first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    t.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: "smooth" });
  };

  // ao dar play num vídeo, pausa os outros da faixa
  const onPlay = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    trackRef.current?.querySelectorAll("video").forEach((v) => {
      if (v !== e.currentTarget) v.pause();
    });
  };

  const videos = media.filter((m) => m.kind === "video").length;
  const screens = media.length - videos;
  const summary = [
    videos && `${videos} ${videos === 1 ? "vídeo" : "vídeos"}`,
    screens && `${screens} ${screens === 1 ? "tela" : "telas"}`,
  ]
    .filter(Boolean)
    .join(" e ");

  const showArrows = !(atStart && atEnd);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="text-sm text-fade">{summary}</p>
        {showArrows && (
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Voltar"
              className="grid h-9 w-9 place-items-center rounded-[3px] border border-rule transition-colors hover:border-ink disabled:opacity-35 disabled:hover:border-rule"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M9 2 4 7l5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Avançar"
              className="grid h-9 w-9 place-items-center rounded-[3px] border border-rule transition-colors hover:border-ink disabled:opacity-35 disabled:hover:border-rule"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="m5 2 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <ul
        ref={trackRef}
        onScroll={update}
        tabIndex={0}
        aria-label={`Vídeos e telas do ${title}`}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:thin] sm:mx-0 sm:scroll-px-0 sm:px-0"
      >
        {media.map((item, i) => (
          <li key={item.src} className={`${itemWidth} shrink-0 snap-start`}>
            <figure>
              <div className="relative aspect-[9/16] overflow-hidden rounded-[4px] bg-paper-deep shadow-[0_1px_0_rgba(27,31,29,.06),0_16px_30px_-18px_rgba(27,31,29,.45)]">
                {item.kind === "video" ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="none"
                    onPlay={onPlay}
                    aria-label={`${title}: ${item.caption}`}
                    className="absolute inset-0 h-full w-full bg-ink object-cover"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={`${title}: ${item.caption}`}
                    fill
                    sizes="300px"
                    priority={priority && i === 0}
                    className="object-cover object-top"
                  />
                )}
              </div>
              <figcaption className="mt-2.5 text-sm leading-snug">
                {item.kind === "video" && (
                  <span className="mr-1.5 inline-block rounded-[2px] bg-ink px-1 py-px align-[1px] font-mono text-[11px] text-slip tabular-nums">
                    {formatSeconds(item.seconds)}
                  </span>
                )}
                {item.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
