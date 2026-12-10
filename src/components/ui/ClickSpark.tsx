"use client";

import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  angle: number;
  start: number;
  length: number;
};

const easeOut = (value: number) => 1 - Math.pow(1 - value, 3);

export function ClickSpark({
  color,
  count = 10,
  radius = 26,
  duration = 480,
  size = 10,
}: {
  color?: string;
  count?: number;
  radius?: number;
  duration?: number;
  size?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const cssColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--accent")
      .trim();

    const sparkColor = color || cssColor || "#60a5fa";

    const sparks: Spark[] = [];
    let frame: number | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.globalCompositeOperation = "lighter";
      context.lineCap = "round";
      context.lineWidth = 1.3;
      context.strokeStyle = sparkColor;

      let alive = 0;

      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index];
        const progress = (now - spark.start) / duration;

        if (progress >= 1) {
          sparks.splice(index, 1);
          continue;
        }

        alive += 1;

        const eased = easeOut(progress);
        const inner = radius * eased * 0.5;
        const outer = radius * eased + spark.length * (1 - progress * 0.4);
        const cos = Math.cos(spark.angle);
        const sin = Math.sin(spark.angle);

        context.globalAlpha = 1 - progress;
        context.beginPath();
        context.moveTo(spark.x + cos * inner, spark.y + sin * inner);
        context.lineTo(spark.x + cos * outer, spark.y + sin * outer);
        context.stroke();
      }

      context.globalAlpha = 1;
      context.globalCompositeOperation = "source-over";

      if (alive > 0) {
        frame = requestAnimationFrame(draw);
      } else {
        frame = null;
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const now = performance.now();
      const baseAngle = Math.random() * Math.PI * 2;

      for (let index = 0; index < count; index += 1) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          angle: baseAngle + (Math.PI * 2 * index) / count,
          start: now,
          length: size * (0.6 + Math.random() * 0.8),
        });
      }

      if (frame === null) {
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown);

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, [color, count, radius, duration, size]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] h-full w-full"
    />
  );
}
