"use client";

import {
  Children,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";

export function HorizontalStage({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const total = Children.count(children);
  const canPin = useMediaQuery(
    "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  );

  useEffect(() => {
    if (!canPin) return;

    const wrap = wrapper.current;
    const rail = track.current;
    if (!wrap || !rail) return;

    let lastIndex = 1;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);
      const panels = Array.from(rail.children) as HTMLElement[];

      const tween = gsap.to(rail, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) {
              gsap.set(bar.current, { scaleX: self.progress });
            }

            const index = Math.min(
              total,
              Math.max(1, Math.ceil(self.progress * total - 0.0001)),
            );

            if (index !== lastIndex && counter.current) {
              lastIndex = index;
              counter.current.textContent = String(index).padStart(2, "0");
            }
          },
        },
      });

      panels.forEach((panel, index) => {
        if (index === 0) return;

        gsap.fromTo(
          panel,
          { opacity: 0.35 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 85%",
              end: "left 45%",
              scrub: true,
            },
          },
        );
      });
    }, wrap);

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener("resize", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    requestAnimationFrame(refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      ctx.revert();
    };
  }, [canPin, total]);

  return (
    <div ref={wrapper} className="relative">
      <div className="stage-viewport relative">
        <div ref={track} className="stage-track">
          {Children.map(children, (child) => (
            <div className="stage-panel">{child}</div>
          ))}
        </div>

        <div className="stage-progress pointer-events-none absolute inset-x-0 bottom-0 z-20 px-6 pb-6 lg:px-10">
          <div className="mx-auto flex max-w-[1600px] items-center justify-end gap-5">
            <div className="h-px w-36 bg-line">
              <div
                ref={bar}
                className="h-full origin-left scale-x-0 bg-accent"
              />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
              <span ref={counter}>01</span> / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
