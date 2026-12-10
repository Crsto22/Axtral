"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Code2,
  LayoutTemplate,
  ShoppingBag,
} from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";
import { site } from "@/content/site";

const PLAN_ICONS = [ShoppingBag, LayoutTemplate, Building2, Code2];

export function Pricing() {
  const root = useRef<HTMLElement>(null);

  const canStack = useMediaQuery(
    "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  );

  useEffect(() => {
    if (!canStack) return;

    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const wrappers = gsap.utils.toArray<HTMLElement>(
        "[data-price-wrapper]",
        el,
      );

      wrappers.forEach((wrapper, index) => {
        const card = wrapper.querySelector<HTMLElement>("[data-price-card]");
        if (!card) return;

        if (index > 0) {
          gsap.fromTo(
            card,
            { scale: 0.97 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top bottom",
                end: "top 45%",
                scrub: true,
              },
            },
          );
        }

        if (index === wrappers.length - 1) return;

        gsap.to(card, {
          scale: 0.94,
          yPercent: -2,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: wrappers[index + 1],
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, [canStack]);

  return (
    <section
      ref={root}
      id="precios"
      className="relative scroll-mt-28 border-t border-line"
    >
      <div className="mx-auto max-w-[1600px] px-6 pb-12 pt-24 lg:px-10 lg:pt-32">
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
          <span className="size-1.5 rounded-full bg-accent" />
          Planes / 06
        </div>

        <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[clamp(2.8rem,7vw,6rem)] uppercase leading-[0.88] tracking-[-0.02em]">
            Planes<span className="text-accent">.</span>
          </h2>

          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Rangos en soles para que tengas una idea. El número final sale
            después de la primera llamada.
          </p>
        </div>
      </div>

      <div className="pricing-list">
        {site.pricing.map((plan, index) => {
          const Icon = PLAN_ICONS[index] ?? ShoppingBag;
          const words = plan.title.split(" ");

          return (
            <div
              key={plan.index}
              data-price-wrapper
              className="pricing-sticky"
              style={{ zIndex: index + 1 }}
            >
              <article
                data-price-card
                className="pricing-card w-full max-w-6xl rounded-[30px] bg-[linear-gradient(135deg,rgba(255,255,255,0.36),rgba(255,255,255,0.05)_36%,rgba(255,255,255,0.14))] p-[2px] shadow-[0_80px_180px_-60px_rgba(0,0,0,1)]"
              >
                <div className="grid overflow-hidden rounded-[28px] bg-[#08080a] lg:min-h-[540px] lg:grid-cols-[1.05fr_0.95fr]">
                  <div className="pricing-paper relative flex flex-col justify-between gap-10 overflow-hidden p-7 text-background lg:p-10">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 600 540"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full text-background opacity-[0.12]"
                    >
                      <g fill="none" stroke="currentColor" strokeWidth="0.7">
                        <circle cx="80" cy="480" r="150" />
                        <circle cx="80" cy="480" r="220" />
                        <circle cx="80" cy="480" r="300" />
                        <circle cx="560" cy="40" r="180" />
                        <path d="M-20 360 Q 120 300 260 360 T 620 330" />
                        <path d="M-20 400 Q 140 340 300 400 T 620 380" />
                        <path d="M300 540 Q 360 420 300 260 T 340 0" />
                        <circle cx="450" cy="380" r="4" />
                        <circle cx="500" cy="300" r="3" />
                        <circle cx="360" cy="220" r="3" />
                      </g>
                    </svg>

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background font-mono text-[10px] text-foreground">
                          {plan.index}
                        </span>

                        <h3 className="flex flex-wrap items-center gap-2 font-sans text-3xl font-black tracking-[-0.045em] sm:text-4xl">
                          <span>{words[0]}</span>
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-background text-foreground">
                            <Icon className="size-3.5" />
                          </span>
                          {words.length > 1 && (
                            <span>{words.slice(1).join(" ")}</span>
                          )}
                        </h3>
                      </div>

                      <p className="mt-1 font-serif text-4xl italic leading-[0.95] text-background/45 sm:text-5xl">
                        {plan.accent}
                      </p>

                      <p className="mt-6 max-w-md text-sm leading-relaxed text-background/60">
                        {plan.description}
                      </p>
                    </div>

                    <div className="relative z-10 flex items-end justify-between gap-6 border-t border-background/15 pt-4">
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-background/40">
                        Entrega
                      </span>
                      <span className="font-sans text-sm font-bold">
                        {plan.delivery}
                      </span>
                    </div>
                  </div>

                  <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#25252b_0%,#111114_45%,#0a0a0c_100%)] p-7 lg:p-10">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(255,255,255,0.09),transparent_45%)]" />

                    <div className="relative z-10">
                      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                        Inversión
                      </p>
                      <p className="mt-3 font-sans text-4xl font-black tracking-[-0.055em] sm:text-5xl">
                        {plan.price}
                      </p>
                      <p className="mt-2 text-xs text-muted">{plan.priceNote}</p>

                      <ul className="mt-6 space-y-3 border-t border-line pt-5">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-[12px] leading-snug text-foreground/75"
                          >
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-line text-accent">
                              <Check className="size-2.5" />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contacto"
                      className="group/cta relative z-10 flex items-center justify-between gap-4 rounded-full bg-foreground py-2 pl-5 pr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-background transition-colors hover:bg-white"
                    >
                      {plan.cta}
                      <span className="flex size-8 items-center justify-center rounded-full bg-background text-foreground">
                        <ArrowUpRight className="size-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="h-16 lg:h-24" />
    </section>
  );
}
