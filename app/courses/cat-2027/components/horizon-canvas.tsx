"use client";

import { useEffect, useRef, useState } from "react";
import { effect, frameLoop, init, sampler, surface, texture } from "vgpu";
import type { FrameLoopHandle } from "vgpu";
import { cn } from "@/lib/utils";
import horizonShader from "./horizon.wgsl";

// The shader samples the home hero background. A small, high-quality WebP is
// enough: the image is a soft gradient, so more pixels only add grain.
const HERO_SRC = "/_next/image?url=%2Fhero-bg.png&w=828&q=100";
const INTRO_MS = 2600;

/**
 * Animated "Horizon" background (WebGPU via vgpu). Fills its positioned
 * parent and fades in on its first frame. Without WebGPU it renders nothing,
 * so whatever sits underneath stays as the fallback.
 */
export default function HorizonCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !("gpu" in navigator)) return;

    let disposed = false;
    let loop: FrameLoopHandle | undefined;
    let gpu: Awaited<ReturnType<typeof init>> | undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Don't spend GPU time while the hero is scrolled out of view.
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    (async () => {
      try {
        const [g, bmp] = await Promise.all([
          init(),
          fetch(HERO_SRC)
            .then((res) => {
              if (!res.ok) throw new Error(`hero-bg fetch failed: ${res.status}`);
              return res.blob();
            })
            .then((blob) => createImageBitmap(blob)),
        ]);
        gpu = g;
        if (disposed) {
          g.dispose();
          return;
        }
        g.onError((err) => console.error("[horizon]", err));

        const surf = surface(g, canvas, { dpr: [1, 2] });
        const tex = texture(g, {
          kind: "2d",
          size: [bmp.width, bmp.height],
          format: "rgba8unorm",
          usage: ["texture_binding", "copy_dst", "render_attachment"],
          label: "hero-bg",
        });
        g.gpu.queue.copyExternalImageToTexture({ source: bmp }, { texture: tex.gpu }, [
          bmp.width,
          bmp.height,
        ]);

        const fx = effect(g, horizonShader, {
          label: "horizon",
          set: {
            p: {
              res: [surf.size[0], surf.size[1]],
              time: 0,
              intro: reduce ? 1 : 0,
              dpr: surf.dpr,
            },
            img: tex,
            smp: sampler(g, {
              magFilter: "linear",
              minFilter: "linear",
              addressModeU: "mirror-repeat",
              addressModeV: "mirror-repeat",
            }),
          },
        });
        surf.onResize(() => {
          fx.set({ p: { res: [surf.size[0], surf.size[1]], dpr: surf.dpr } });
        });

        const start = performance.now();
        let first = true;
        loop = frameLoop(g, (frame) => {
          if (!visible) return;
          const elapsed = performance.now() - start;
          // Reduced motion: one still, fully unwound frame.
          const time = reduce ? 18 : elapsed / 1000;
          const k = Math.min(1, elapsed / INTRO_MS);
          const intro = reduce ? 1 : 1 - Math.pow(1 - k, 4);
          fx.set({ p: { time, intro } });
          frame.pass(surf, fx);

          if (first) {
            first = false;
            requestAnimationFrame(() => {
              if (!disposed) setReady(true);
            });
          }
        });
      } catch (err) {
        console.warn("[horizon] WebGPU unavailable, keeping the static background.", err);
      }
    })();

    return () => {
      disposed = true;
      loop?.stop();
      gpu?.dispose();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn(
        "absolute inset-0 h-full w-full transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  );
}
