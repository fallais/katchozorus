"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { getSpecies } from "@/content/catalog";
import type { Result } from "@/domain/shared/result";
import { periodText, speciesText } from "@/presentation/game/i18n/language";
import { LANDING_TEXT } from "../landing/landingText";
import { openGpu, type Gpu, type GpuFailure } from "./webgpu/gpu";
import { createHerdScene } from "./webgpu/herdScene";
import { createLagoonScene } from "./webgpu/lagoonScene";
import { runLoop } from "./webgpu/loop";
import { createShoreScene } from "./webgpu/shoreScene";
import { createStoneScene } from "./webgpu/stoneScene";
import type { LabScene, SceneFactory } from "./webgpu/scene";
import styles from "./WebGpuLab.module.css";

interface Demo {
  readonly id: string;
  readonly name: string;
  readonly about: string;
  readonly create: SceneFactory;
}

const DEMOS: readonly Demo[] = [
  {
    id: "shore",
    name: "The shore",
    about:
      "Sky, land and sea in one view, drawn smooth at full resolution. Each creature keeps still until the mouse is on it: then it walks, swims or flies, and carries on a moment after the mouse leaves.",
    create: createShoreScene,
  },
  {
    id: "herd",
    name: "The herd",
    about:
      "The game's own sprites, animated on the GPU from their shapes alone: legs swing, necks and tails sway. A whole day passes in 48 seconds.",
    create: createHerdScene,
  },
  {
    id: "stone",
    name: "Kept in stone",
    about:
      "One grain of sand for every pixel of a sprite, moved by a compute shader: the creature is built from the feet up, stands a while, then the wind takes it away.",
    create: createStoneScene,
  },
  {
    id: "lagoon",
    name: "The lagoon",
    about:
      "The swimmers use the same sprites, with a swimming gait instead of a walk: bodies wave and flippers row. The water tints them by depth and ripples them row by row.",
    create: createLagoonScene,
  },
];

const FAILURES: Readonly<Record<GpuFailure, string>> = {
  unsupported: "This browser has no WebGPU. Try a recent Chrome, Edge or Safari.",
  noAdapter: "WebGPU is there, but no graphics adapter was found.",
  noContext: "The canvas would not give a WebGPU context.",
};

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

/** The card shown beside the mouse for the creature under it. */
function SpeciesCard({ speciesId }: { readonly speciesId: string }) {
  const species = getSpecies(speciesId);
  return (
    <>
      <strong>{species.name}</strong>
      <em>{speciesText(speciesId).meaning}</em>
      <span>{periodText(species.dex.period)}</span>
    </>
  );
}

/** A development page to try WebGPU dinosaur animations for the landing page's hero. */
export function WebGpuLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gpuRef = useRef<Promise<Result<Gpu, GpuFailure>> | null>(null);
  const sceneRef = useRef<LabScene | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [demoId, setDemoId] = useState<string>(DEMOS[0]?.id ?? "");
  const [status, setStatus] = useState("Starting WebGPU…");
  const [caption, setCaption] = useState("");
  const [fps, setFps] = useState<number | null>(null);
  const [onLanding, setOnLanding] = useState(true);
  const demo = DEMOS.find((candidate) => candidate.id === demoId);
  const landing = LANDING_TEXT.en;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas === null || demo === undefined) return;
    let cancelled = false;
    let scene: LabScene | null = null;
    let stop: (() => void) | null = null;
    gpuRef.current ??= openGpu(canvas);
    gpuRef.current
      .then(async (opened) => {
        if (!opened.ok) {
          setStatus(FAILURES[opened.error]);
          return;
        }
        const gpu = opened.value;
        gpu.device.addEventListener("uncapturederror", (event) => setStatus(event.error.message));
        const created = await demo.create(gpu, { caption: setCaption, hover: setHovered });
        if (cancelled) {
          created.destroy();
          return;
        }
        scene = created;
        sceneRef.current = created;
        [canvas.width, canvas.height] = created.resolution;
        stop = runLoop(created, setFps);
        setStatus("");
      })
      .catch((error: unknown) => setStatus(describe(error)));
    return () => {
      cancelled = true;
      stop?.();
      scene?.destroy();
      sceneRef.current = null;
      setFps(null);
      setCaption("");
      setHovered(null);
    };
  }, [demo]);

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>): void => {
    const canvas = event.currentTarget;
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    sceneRef.current?.pointer?.([(x / box.width) * canvas.width, (y / box.height) * canvas.height]);
    // Moved by hand rather than through state, so following the mouse never re-renders.
    cardRef.current?.style.setProperty("translate", `${x + 16}px ${y + 16}px`);
  };

  return (
    <main className={styles.lab}>
      <header className={styles.header}>
        <h1>WebGPU lab</h1>
        <p>Ideas for the landing page&apos;s hero. Development only.</p>
      </header>
      <nav className={styles.tabs}>
        {DEMOS.map((candidate) => (
          <button
            key={candidate.id}
            type="button"
            className={candidate.id === demoId ? styles.tabActive : styles.tab}
            onClick={() => setDemoId(candidate.id)}
          >
            {candidate.name}
          </button>
        ))}
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={onLanding}
            onChange={(event) => setOnLanding(event.target.checked)}
          />
          Show the landing&apos;s title over it
        </label>
      </nav>
      <section className={styles.stage}>
        <canvas
          ref={canvasRef}
          className={hovered === null ? styles.canvas : styles.canvasHover}
          onPointerMove={onPointerMove}
          onPointerLeave={() => sceneRef.current?.pointer?.(null)}
        />
        <div ref={cardRef} className={styles.card} hidden={hovered === null} data-lab-card>
          {hovered === null ? null : <SpeciesCard speciesId={hovered} />}
        </div>
        {onLanding ? (
          <div className={styles.overlay}>
            <h2>{landing.title}</h2>
            <span className={styles.play}>{landing.playNow}</span>
          </div>
        ) : null}
        {status === "" ? null : (
          <p className={styles.status} data-lab-status>
            {status}
          </p>
        )}
      </section>
      <footer className={styles.footer}>
        <p>{demo?.about}</p>
        <p className={styles.meta}>
          <span data-lab-caption>{caption}</span>
          <span data-lab-fps>{fps === null ? "" : `${fps} fps`}</span>
        </p>
      </footer>
    </main>
  );
}
