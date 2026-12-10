"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";
import { site } from "@/content/site";
import { cx } from "@/lib/utils";

type Step = (typeof site.process)[number];

function StepCard({ step }: { step: Step }) {
  return (
    <div className="overflow-hidden rounded-lg border-l-2 border-background bg-foreground text-background shadow-[0_35px_90px_-35px_rgba(0,0,0,0.95)]">
      <div className="flex items-center justify-between gap-3 border-b border-background/10 px-3 py-2">
        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em]">
          {step.title}
        </span>
        <span aria-hidden="true" className="flex gap-0.5">
          {[0, 1, 2, 3].map((dot) => (
            <span key={dot} className="size-1 bg-background/80" />
          ))}
        </span>
      </div>

      <div className="relative aspect-[16/7] w-full overflow-hidden bg-background/10">
        <Image
          src={step.image}
          alt=""
          fill
          sizes="300px"
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
      </div>

      <div className="p-3">
        <h3 className="font-sans text-sm font-black tracking-[-0.02em]">
          {step.cardTitle}
        </h3>
        <p className="mt-1 text-[10px] leading-snug text-background/55">
          {step.description}
        </p>
      </div>
    </div>
  );
}

export function Timeline() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLSpanElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const mountain = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const canPin = useMediaQuery(
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  );

  useEffect(() => {
    if (!canPin) return;

    const el = root.current;
    const rail = track.current;
    if (!el || !rail) return;

    const ctx = gsap.context(() => {
      const distance = () =>
        Math.max(0, rail.scrollWidth - window.innerWidth);

      const tween = gsap.to(rail, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (line.current) {
              gsap.set(line.current, { scaleX: self.progress });
            }

            if (tip.current) {
              gsap.set(tip.current, { left: `${self.progress * 100}%` });
            }

            if (aura.current) {
              gsap.set(aura.current, {
                left: `${10 + self.progress * 78}%`,
              });
            }

            const index = Math.min(
              site.process.length - 1,
              Math.floor(self.progress * site.process.length),
            );

            setActive((previous) => (previous === index ? previous : index));
          },
        },
      });

      if (mountain.current) {
        gsap.to(mountain.current, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      return () => tween.kill();
    }, el);

    return () => ctx.revert();
  }, [canPin]);

  return (
    <section
      ref={root}
      id="proceso"
      className="proceso scroll-mt-28 border-t border-line"
    >
      <div className="proceso-sticky">
        {/* Horizontal pinned version */}
        <div className="proceso-horizontal absolute inset-0 overflow-hidden">
          <div
            ref={mountain}
            aria-hidden="true"
            className="absolute -inset-y-[8%] inset-x-0"
          >
            <Image
              src="/images/proceso/mountain.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_42%] grayscale brightness-[0.4] contrast-[1.3]"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,transparent_15%,rgba(8,8,10,0.82)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(194,197,203,0.12),transparent_55%)]" />

          <div
            ref={aura}
            aria-hidden="true"
            className="pointer-events-none absolute top-[62%] z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,197,203,0.18),transparent_65%)] blur-3xl"
            style={{ left: "10%" }}
          />

          <div className="absolute inset-x-0 top-0 z-20 px-6 pt-24 lg:px-10">
            <div className="mx-auto flex max-w-[1600px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Método / 04
                </div>

                <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] uppercase leading-[0.9] tracking-[-0.02em]">
                  Nuestro <span className="text-accent">método.</span>
                </h2>
              </div>

              <p className="max-w-xs text-xs leading-relaxed text-muted">
                Cinco pasos, cero cajas negras.{" "}
                <span className="font-serif italic text-foreground/60">
                  Sabes qué pasa en cada uno.
                </span>
              </p>
            </div>
          </div>

          <div className="absolute inset-0 z-20">
            <div
              ref={track}
              className="relative flex h-full w-max pl-[10vw] pr-[10vw]"
            >
              <div className="absolute left-[10vw] right-[40vw] top-[62%] h-px bg-line">
                <div
                  ref={line}
                  className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent/50 via-accent to-foreground"
                />
                <span
                  ref={tip}
                  className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_18px_rgba(242,239,231,0.9)]"
                  style={{ left: "0%" }}
                />
              </div>

              {site.process.map((step, index) => {
                const above = index % 2 === 1;
                const isActive = index === active;

                return (
                  <div
                    key={step.title}
                    className="relative h-full w-[30vw] shrink-0"
                  >
                    <span
                      className={cx(
                        "absolute left-0 top-[62%] z-30 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[9px] transition-all duration-500",
                        isActive
                          ? "border-accent bg-background text-accent shadow-[0_0_34px_rgba(194,197,203,0.35)]"
                          : index < active
                            ? "border-foreground/25 bg-foreground/[0.06] text-foreground/65"
                            : "border-line bg-background/50 text-muted/55",
                      )}
                    >
                      {isActive && (
                        <span className="timeline-pulse absolute inset-0 rounded-full border border-accent" />
                      )}
                      <span className="relative">{step.index}</span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute left-[19px] h-6 w-px bg-line",
                        above ? "bottom-[38%]" : "top-[62%]",
                      )}
                    />

                    <div
                      className={cx(
                        "absolute left-0 w-[300px] transition-opacity duration-500",
                        above
                          ? "bottom-[calc(38%+24px)]"
                          : "top-[calc(62%+24px)]",
                        isActive ? "opacity-100" : "opacity-45",
                      )}
                    >
                      <StepCard step={step} />
                    </div>

                    <span
                      className={cx(
                        "absolute left-0 inline-flex border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] transition-colors duration-300",
                        above
                          ? "top-[calc(62%+10px)]"
                          : "bottom-[calc(38%+10px)]",
                        isActive
                          ? "border-accent/40 text-accent"
                          : "border-line text-muted/55",
                      )}
                    >
                      {step.range}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted lg:flex">
            Desplázate
            <ArrowDown className="size-3.5" />
          </div>
        </div>

        {/* Vertical version: mobile + reduced motion */}
        <div className="proceso-vertical px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Método / 04
            </div>

            <h2 className="mt-6 font-display text-[clamp(2.6rem,9vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.02em]">
              Nuestro <span className="text-accent">método.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Cinco pasos, cero cajas negras.{" "}
              <span className="font-serif italic text-foreground/60">
                Sabes qué pasa en cada uno.
              </span>
            </p>

            <ol className="mt-12 border-l border-line pl-6">
              {site.process.map((step) => (
                <li key={step.title} className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[31px] top-0 z-10 flex size-10 items-center justify-center rounded-full border border-line bg-background font-mono text-[9px] text-accent">
                    {step.index}
                  </span>

                  <div className="flex flex-col gap-4 pl-3 sm:flex-row sm:pl-0">
                    <div className="relative aspect-[16/9] w-full max-w-[210px] shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={step.image}
                        alt=""
                        fill
                        sizes="210px"
                        className="object-cover grayscale"
                      />
                    </div>

                    <div>
                      <p className="inline-flex border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                        {step.range}
                      </p>
                      <h3 className="mt-2 font-sans text-lg font-black tracking-[-0.02em]">
                        {step.cardTitle}
                      </h3>
                      <p className="mt-1 text-[10px] font-mono uppercase tracking-[0.14em] text-muted/60">
                        {step.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
