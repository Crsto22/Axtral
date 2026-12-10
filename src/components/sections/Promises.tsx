"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/content/site";
import { ChromeBadge } from "@/components/ui/ChromeBadge";

export function Promises() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: el,
          start: "top 68%",
          once: true,
        },
      });

      tl.from("[data-promise-badge]", {
        y: 14,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          "[data-promise-line]",
          { yPercent: 110, duration: 1.15, stagger: 0.08 },
          0.12,
        )
        .from(
          "[data-promise-card]",
          { y: 42, opacity: 0, duration: 1.1 },
          0.35,
        )
        .from(
          "[data-promise-item]",
          { y: 18, duration: 0.7, stagger: 0.08 },
          0.55,
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="promesas"
      className="promises relative flex min-h-svh scroll-mt-28 flex-col justify-center overflow-hidden border-t border-line px-6 py-24 lg:px-10 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="smoke smoke-a" />
        <div className="smoke smoke-b" />
        <div className="smoke smoke-c" />
        <div className="grid-lines absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/10 to-background" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div data-promise-badge className="flex justify-center">
          <ChromeBadge
            label={site.promises.badge}
            index={site.promises.index}
          />
        </div>

        <h2 className="mt-8 text-center font-sans text-[clamp(2.1rem,5vw,3.75rem)] font-black leading-[1.03] tracking-[-0.055em] text-foreground">
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-promise-line className="block">
              {site.promises.title}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-promise-line className="block text-accent">
              {site.promises.subtitle}
            </span>
          </span>
        </h2>

        <dl
          data-promise-card
          className="promises-card relative mx-auto mt-12 grid w-full max-w-3xl grid-cols-2 gap-y-9 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-9 shadow-[0_50px_140px_-50px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:flex sm:items-stretch sm:gap-8 sm:px-8 sm:py-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[90px]"
          />

          {site.promises.items.map((item, index) => (
            <div
              key={item.label}
              data-promise-item
              className="promise-item relative z-10 flex flex-1 flex-col items-center justify-center text-center"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute -left-4 top-1/2 hidden h-12 w-px -translate-y-1/2 border-l border-dashed border-white/20 sm:block"
                />
              )}

              <dt className="mb-2 text-[10px] font-medium uppercase tracking-[0.06em] text-muted sm:text-xs">
                {item.label}
              </dt>
              <dd className="flex items-baseline whitespace-nowrap font-sans text-2xl font-black leading-none tracking-[-0.05em] text-foreground sm:text-3xl">
                {item.value}
                <span className="ml-0.5 whitespace-nowrap text-lg font-black tracking-[-0.04em] sm:text-2xl">
                  {item.unit}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
