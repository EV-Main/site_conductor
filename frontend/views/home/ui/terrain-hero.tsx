"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Container } from "@evinvest/uikit";
import { mountTerrain } from "../lib/terrain/scene";

/**
 * Client island — the canvas and the two boxes the scene measures. The copy
 * above the field (`children`) and the E[V] caption (`label`) are rendered on
 * the server and only positioned here.
 */
export function TerrainHero({
  children,
  label,
}: {
  children: ReactNode;
  label: ReactNode;
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current,
      field = fieldRef.current;
    const canvas = canvasRef.current,
      label = labelRef.current;
    if (!hero || !field || !canvas || !label) return;
    return mountTerrain({ hero, field, canvas, label });
  }, []);

  return (
    <div ref={heroRef} className="relative isolate flex flex-col">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        // The nearest rows fade out, so the surface ends on the rule of the facts
        // strip below and not on a cut edge.
        className="pointer-events-none absolute inset-0 -z-1 block size-full mask-b-from-86%"
      />
      <Container>
        {children}
        {/* The motion spec's field height: the scene puts its horizon just
            below this box's top. */}
        <div
          ref={fieldRef}
          className="relative h-84 lg:h-[clamp(22.5rem,44vh,29.375rem)]"
        >
          {/* `transform` is the scene's (it follows the anchor every frame);
              the side flip uses `translate`, a separate property, so the two
              compose instead of overwriting each other. */}
          <div
            ref={labelRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 -mt-9.5 flex flex-col items-start gap-1.25 whitespace-nowrap text-ink opacity-0 transition-opacity duration-800 will-change-transform data-left:items-end data-left:-translate-x-full data-on:opacity-100"
          >
            {label}
          </div>
        </div>
      </Container>
    </div>
  );
}
