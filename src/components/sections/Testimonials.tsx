"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { cx } from "@/lib/utils";

const items = site.testimonials;

function Stars({ className }: { className?: string }) {
  return (
    <span className={cx("flex items-center gap-0.5", className)}>
      {[0, 1, 2, 3, 4].map((star) => (
        <Star key={star} className="size-3 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const current = items[active];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActive((previous) => (previous + 1) % items.length);
    }, 6500);

    return () => clearInterval(id);
  }, []);

  const previous = () => {
    setActive((currentIndex) =>
      currentIndex === 0 ? items.length - 1 : currentIndex - 1,
    );
  };

  const next = () => {
    setActive((currentIndex) => (currentIndex + 1) % items.length);
  };

  return (
    <section
      id="testimonios"
      className="testimonials relative overflow-hidden border-t border-line bg-[linear-gradient(180deg,#f2efe7_0%,#e9e5dc_42%,#d8d4ca_62%,#08080a_100%)] text-background"
    >
      <div
        aria-hidden="true"
        className="testimonials-lines pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[70%] -translate-x-1/2 rounded-full bg-white/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 pt-24 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-background/55">
            <span className="flex gap-0.5">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-1 bg-accent" />
              ))}
            </span>
            Axtral® — Reseñas / 07
          </div>

          <p className="hidden max-w-xs text-right text-xs leading-relaxed text-background/50 sm:block">
            Personas y equipos que ya dieron el paso.
          </p>
        </div>

        <h2 className="pointer-events-none mt-6 select-none whitespace-nowrap bg-gradient-to-b from-background/30 via-background/10 to-transparent bg-clip-text text-center font-display text-[clamp(4.5rem,14vw,14rem)] uppercase leading-[0.78] tracking-[-0.03em] text-transparent">
          Opiniones
        </h2>

        <div className="mt-4 grid items-stretch gap-6 pb-24 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal className="h-full">
            <div className="relative flex h-full min-h-[500px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#0b0b0c] p-7 text-foreground">
              <div className="stats-smoke pointer-events-none absolute inset-0" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_18%,rgba(194,197,203,0.2),transparent_60%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_85%,rgba(242,239,231,0.06),transparent_55%)]" />

              <div className="relative space-y-8">
                {site.testimonialStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-sans text-5xl font-black tracking-[-0.05em]">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative">
                <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
                  <Stars className="text-accent" />
                  <span className="font-mono text-[9px] tracking-[0.18em] text-muted">
                    4.9 / 5
                  </span>
                </div>
                <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.18em] text-muted/55">
                  Basado en 14 reseñas
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="h-full" delay={0.1}>
            <div className="testimonial-paper relative flex h-full min-h-[500px] flex-col overflow-hidden rounded-[26px] text-background">
              <div className="testimonial-grid pointer-events-none absolute inset-0" />
              <div className="relative flex items-center justify-between px-6 pt-5">
                <span
                  aria-live="polite"
                  className="font-mono text-[9px] tracking-[0.18em] text-background/55"
                >
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>

                <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-background/55">
                  <Stars className="text-background" />
                  {current.rating.toFixed(1)}
                </span>
              </div>

              <div key={active} className="testimonial-card-in relative flex flex-1 flex-col">
                <div className="px-5 pt-4">
                  <div className="relative mx-auto w-full max-w-[560px]">
                    <div className="relative overflow-hidden rounded-t-[14px] border border-background/25 bg-[#0b0b0c] p-[5px] shadow-[0_28px_60px_-28px_rgba(0,0,0,0.45)]">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[9px] bg-background">
                        <Image
                          src={current.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 560px, 100vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                      </div>
                    </div>

                    <div className="mx-auto h-2.5 w-[104%] -translate-x-[2%] rounded-b-xl bg-[linear-gradient(180deg,#d6d0c4,#b8b1a4)] shadow-[0_8px_20px_rgba(0,0,0,0.25)]" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <blockquote className="font-sans text-xl font-semibold leading-snug tracking-[-0.01em] sm:text-2xl">
                    “{current.quote}”
                  </blockquote>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-background/15 pt-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background font-mono text-[10px] text-foreground">
                        {current.initials}
                      </span>
                      <div>
                        <p className="text-sm font-bold">{current.name}</p>
                        <p className="text-[10px] text-background/50">
                          {current.role} · {current.company}
                        </p>
                      </div>
                    </div>

                    <span className="hidden border border-background/15 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-background/50 sm:inline">
                      {current.project}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative mt-auto flex items-center justify-between border-t border-background/15 px-6 py-3">
                <div className="flex items-center gap-1.5">
                  {items.map((item, index) => (
                    <span
                      key={item.name}
                      className={cx(
                        "h-1 w-8 transition-colors duration-300",
                        index === active
                          ? "bg-background"
                          : "bg-background/20",
                      )}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={previous}
                    aria-label="Testimonio anterior"
                    className="flex size-8 items-center justify-center rounded-full border border-background/20 text-background transition-colors hover:bg-background hover:text-foreground"
                  >
                    <ArrowLeft className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Siguiente testimonio"
                    className="flex size-8 items-center justify-center rounded-full border border-background/20 text-background transition-colors hover:bg-background hover:text-foreground"
                  >
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
