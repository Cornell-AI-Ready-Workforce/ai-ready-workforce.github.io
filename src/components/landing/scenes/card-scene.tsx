"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import "./scenes.css";

// The animated copy of a card's picture, laid over the still one. Nothing is
// loaded until the card is nearly on screen, nothing at all with reduced motion,
// and the still picture is what shows until the scene is ready.

type Scene = { library: "aiw" | "rf"; body?: ReactNode; markup?: string };

// The same framing as each tryout page, in this card's shape.
const RELATIONAL: Record<string, [id: string, viewBox: string]> = {
  "after-resignations": ["S3A", "0 0 2000 1125"],
  "taken-credit": ["S1A", "1004 285 996 463"],
  "promised-raise": ["S2A", "0 40 2000 931"],
  "internal-rollout": ["S4A", "0 60 2000 931"],
};

async function loadScene(key: string, featured: boolean): Promise<Scene> {
  if (key in RELATIONAL) {
    const { relationalScene, relationalImages } = await import("./relational");
    const markup = relationalScene(...RELATIONAL[key]);
    // Swap only once the art is here, so the card is never half drawn.
    await Promise.all(
      relationalImages(markup).map((src) => {
        const image = new Image();
        image.src = src;
        return image.decode();
      }),
    );
    return { library: "rf", markup };
  }
  const { platformScene } = await import("./platform");
  return { library: "aiw", body: platformScene(key, featured) };
}

/** `at` is the tryout page's own delay before a card's load motion, in seconds. */
export function CardScene({ scene: key, featured, at }: { scene: string; featured: boolean; at: number }) {
  const host = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState<Scene | null>(null);
  const [playing, setPlaying] = useState(false);
  const [still, setStill] = useState(true);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const box = host.current?.parentElement;
    if (!box) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => setStill(reduced.matches);
    onPreference();
    reduced.addEventListener("change", onPreference);
    const approaching = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "400px" });
    const visible = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting));
    approaching.observe(box);
    visible.observe(box);
    return () => {
      reduced.removeEventListener("change", onPreference);
      approaching.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    if (still || !near || scene) return;
    let wanted = true;
    // A scene that will not load leaves the still picture in place.
    loadScene(key, featured).then((loaded) => wanted && setScene(loaded), () => {});
    return () => {
      wanted = false;
    };
  }, [still, near, scene, key, featured]);

  const shown = scene && !still;
  // The same object on every render: React rewrites innerHTML for a new one,
  // which would restart the scene each time the card left or entered the screen.
  const html = useMemo(() => ({ __html: scene?.markup ?? "" }), [scene]);

  // Pointer parallax, and on the conversations the main effect speeding up.
  useEffect(() => {
    const root = host.current;
    const card = root?.closest("article");
    if (!shown || !root || !card) return;
    const tilt = (mx: number, my: number) => {
      for (const layer of root.querySelectorAll<SVGElement>(".L")) {
        layer.style.setProperty("--mx", mx.toFixed(3));
        layer.style.setProperty("--my", my.toFixed(3));
      }
    };
    const hurry = (rate: number) => {
      for (const animation of root.getAnimations({ subtree: true })) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (target?.closest(".main")) animation.updatePlaybackRate(rate);
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      tilt(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && hurry(2.2);
    const leave = () => {
      tilt(0, 0);
      hurry(1);
    };
    const focus = () => hurry(2.2);
    const blur = () => hurry(1);
    // The pointer or the keyboard may have got to the card before its scene did.
    const hovered = card.matches(":hover") && window.matchMedia("(hover: hover)").matches;
    if (hovered || card.matches(":has(:focus-visible)")) hurry(2.2);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("focusin", focus);
    card.addEventListener("focusout", blur);
    return () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("focusin", focus);
      card.removeEventListener("focusout", blur);
    };
  }, [shown]);

  const zoom = "transition-transform duration-700 group-hover:scale-[1.03]";
  const style = { "--at": `${at}s` } as React.CSSProperties;
  if (!shown) return <span ref={host} aria-hidden="true" />;
  const className = `card-scene scene-${scene.library} ${playing ? "playing" : ""} ${zoom}`;
  return scene.markup ? (
    <span key="rf" ref={host} aria-hidden="true" className={className} style={style} dangerouslySetInnerHTML={html} />
  ) : (
    <span key="aiw" ref={host} aria-hidden="true" className={className} style={style}>
      {scene.body}
    </span>
  );
}
