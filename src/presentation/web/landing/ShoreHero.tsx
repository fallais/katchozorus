"use client";

import { useEffect, useRef, useState } from "react";
import type { Language } from "@/domain/shared/language";
import { openGpu } from "../webgpu/gpu";
import { trackPointer, watchSize } from "../webgpu/host";
import { runLoop, type Loop } from "../webgpu/loop";
import type { LabScene } from "../webgpu/scene";
import { createShoreScene } from "../webgpu/shoreScene";
import { SpeciesCard } from "./SpeciesCard";
import styles from "./ShoreHero.module.css";

const CARD_GAP = 18;

export interface ShoreHeroProps {
  readonly assetsBaseUrl: string;
  readonly language: Language;
}

/**
 * The landing's living backdrop: the shore drawn over its own still, which is all that shows where
 * WebGPU is missing or the visitor asks for less motion. It only draws while it is on screen.
 */
export function ShoreHero({ assetsBaseUrl, language }: ShoreHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let scene: LabScene | null = null;
    let loop: Loop | null = null;
    let time = 0;
    const stops: (() => void)[] = [];
    const moveCard = (event: PointerEvent): void => {
      const card = cardRef.current;
      if (card === null) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      // Beside the pointer, flipped to its other side near the right or bottom edge.
      const left =
        x + CARD_GAP + card.offsetWidth > box.width
          ? x - CARD_GAP - card.offsetWidth
          : x + CARD_GAP;
      const top =
        y + CARD_GAP + card.offsetHeight > box.height
          ? y - CARD_GAP - card.offsetHeight
          : y + CARD_GAP;
      // Moved by hand rather than through state, so following the pointer never re-renders.
      card.style.setProperty("translate", `${left}px ${top}px`);
    };
    const showing = (visible: boolean): void => {
      if (scene === null) return;
      if (visible && loop === null) loop = runLoop(scene, null, time);
      if (!visible && loop !== null) {
        time = loop.stop();
        loop = null;
      }
    };
    openGpu(canvas)
      .then(async (opened) => {
        // Without WebGPU the still stays, which is the page working as meant.
        if (!opened.ok) return;
        const gpu = opened.value;
        gpu.device.addEventListener("uncapturederror", (event) => reportError(event.error));
        const created = await createShoreScene({
          gpu,
          events: { caption: () => undefined, hover: setHovered },
          assetsBaseUrl,
        });
        if (cancelled) {
          created.destroy();
          return;
        }
        scene = created;
        const observer = new IntersectionObserver(([entry]) =>
          showing(entry?.isIntersecting ?? false),
        );
        observer.observe(canvas);
        stops.push(watchSize(canvas, created), trackPointer(canvas, created, moveCard), () =>
          observer.disconnect(),
        );
        setLive(true);
      })
      .catch((error: unknown) => reportError(error));
    return () => {
      cancelled = true;
      loop?.stop();
      for (const stop of stops) stop();
      scene?.destroy();
    };
  }, [assetsBaseUrl]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className={[styles.canvas, live ? styles.live : "", hovered === null ? "" : styles.pointing]
          .filter(Boolean)
          .join(" ")}
      />
      <div ref={cardRef} className={styles.card} hidden={hovered === null}>
        {hovered === null ? null : <SpeciesCard speciesId={hovered} language={language} />}
      </div>
    </>
  );
}
