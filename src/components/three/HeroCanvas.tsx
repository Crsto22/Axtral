"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

const Scene = dynamic(
  () => import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => <div className="hero-glow absolute inset-0" />,
  },
);

export function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const enabled = isDesktop && !reduceMotion;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );

    const onVisibilityChange = () =>
      setTabVisible(document.visibilityState === "visible");

    observer.observe(el);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-hero-canvas
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {enabled ? (
        <Scene active={inView && tabVisible} />
      ) : (
        <div className="hero-glow absolute inset-0" />
      )}

      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,var(--background)_96%)]" />
    </div>
  );
}
