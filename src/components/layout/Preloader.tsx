"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

const WORD = "AXTRAL";

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // En reduced motion el overlay se oculta por CSS (.preloader).
    if (reduceMotion) return;

    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.classList.add("overflow-hidden");

    const finish = () => {
      lenis?.start();
      document.documentElement.classList.remove("overflow-hidden");
      document.documentElement.dataset.intro = "done";
      window.dispatchEvent(new Event("axtral:intro"));
      setDone(true);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.inOut" },
        onComplete: finish,
      });

      tl.from(
        ".pl-letter",
        {
          yPercent: 120,
          opacity: 0,
          duration: 0.9,
          stagger: 0.055,
          ease: "expo.out",
        },
        0.15,
      )
        .from(
          ".pl-meta",
          { opacity: 0, y: 10, duration: 0.6, ease: "power2.out" },
          0.55,
        )
        .fromTo(
          ".pl-line span",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
          0.2,
        )
        .to(".pl-inner", { opacity: 0, duration: 0.35 }, "+=0.25")
        .to(
          el,
          { yPercent: -100, duration: 1, ease: "expo.inOut" },
          "<0.05",
        );
    }, el);

    return () => {
      ctx.revert();
      lenis?.start();
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
    >
      <div className="pl-inner flex flex-col items-center">
        <div className="flex overflow-hidden font-display text-[clamp(3.5rem,12vw,8rem)] uppercase leading-[0.9] tracking-[-0.02em]">
          {WORD.split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className="overflow-hidden">
              <span className="pl-letter inline-block">{letter}</span>
            </span>
          ))}
          <span className="pl-letter inline-block text-accent">.</span>
        </div>

        <div className="pl-meta mt-6 flex w-full max-w-xs items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
          <span>Axtral</span>
          <span>Lima, Perú</span>
        </div>

        <div className="pl-line mt-4 h-px w-full max-w-xs overflow-hidden bg-line">
          <span className="block h-full w-full origin-left bg-accent" />
        </div>
      </div>
    </div>
  );
}
