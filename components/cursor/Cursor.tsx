"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Contextual cursor. Only active on fine pointers with hover support.
 * Reads [data-cursor] and [data-cursor-label] from the hovered element.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    document.documentElement.classList.add("cursor-none-desktop");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf = 0;
    let visible = false;
    let mode = "";

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
    };

    const onOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      const next = el?.dataset.cursor ?? "";
      if (next === mode) return;
      mode = next;
      if (!ringRef.current || !labelRef.current) return;
      const interactive = next !== "";
      ringRef.current.style.width = interactive ? "76px" : "34px";
      ringRef.current.style.height = interactive ? "76px" : "34px";
      ringRef.current.style.backgroundColor = interactive ? "rgba(194,243,107,0.95)" : "transparent";
      ringRef.current.style.borderColor = interactive ? "transparent" : "rgba(242,244,247,0.45)";
      labelRef.current.textContent = el?.dataset.cursorLabel ?? "";
      labelRef.current.style.opacity = next === "label" ? "1" : "0";
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("cursor-none-desktop");
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 flex h-[34px] w-[34px] items-center justify-center rounded-full border opacity-0 transition-[width,height,background-color,border-color,opacity] duration-300"
        style={{ borderColor: "rgba(242,244,247,0.45)" }}
      >
        <span
          ref={labelRef}
          className="mono text-[9px] font-semibold tracking-[0.16em] text-[#07090d] opacity-0 transition-opacity duration-200"
        />
      </div>
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1 w-1 rounded-full bg-lime opacity-0 transition-opacity duration-200"
      />
    </div>
  );
}
