"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  LayoutTemplate,
  Monitor,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";
import { site } from "@/content/site";
import { cx } from "@/lib/utils";

const ICONS: LucideIcon[] = [Monitor, LayoutTemplate, Code2, Smartphone];
const LAYERS = 8;
const ENTRY_DIRECTIONS = ["left", "top", "bottom", "right"] as const;

function ServiceVisual({
  index,
  compact = false,
}: {
  index: number;
  compact?: boolean;
}) {
  const service = site.services[index];
  const Icon = ICONS[index] ?? Monitor;
  const entry = ENTRY_DIRECTIONS[index % ENTRY_DIRECTIONS.length];

  return (
    <div
      className={cx(
        "service-figure relative flex items-center justify-center",
        compact ? "h-[280px]" : "h-[440px] lg:h-[560px]",
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute select-none font-display leading-none text-foreground/[0.045]",
          compact ? "text-[9rem]" : "text-[15rem] lg:text-[21rem]",
        )}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="service-figure-float relative">
        <div
          key={index}
          className={cx(
            "service-figure-in relative",
            `service-figure-in-${entry}`,
            compact ? "size-[175px]" : "size-[290px] lg:size-[340px]",
          )}
        >
          <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(194,197,203,0.26),transparent_65%)] blur-2xl" />

          <div className="service-icon-plate absolute inset-4 rounded-full border border-line/60" />

          <div className="service-figure-3d absolute inset-0">
            {Array.from({ length: LAYERS }).map((_, layer) => (
              <Icon
                key={layer}
                strokeWidth={1.2}
                className="service-icon-layer"
                style={{
                  transform: `translateZ(${-layer * 8}px)`,
                  color: layer === 0 ? "var(--foreground)" : "var(--accent)",
                  opacity:
                    layer === 0 ? 1 : Math.max(0.02, 0.22 - layer * 0.024),
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="absolute bottom-0 text-center">
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
            Servicio {String(index + 1).padStart(2, "0")}
          </p>
          <p className="mt-1 font-display text-xl uppercase tracking-[-0.01em] lg:text-2xl">
            {service.title}
          </p>
        </div>
      )}
    </div>
  );
}

function ServiceContent({ index }: { index: number }) {
  const service = site.services[index];

  return (
    <div key={index} className="service-content-in">
      <div className="flex items-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-full border border-line bg-background/60 font-mono text-sm tracking-[0.1em] text-accent">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
          Servicio
        </span>
      </div>

      <h2 className="mt-7 font-display text-[clamp(3rem,5.5vw,5.5rem)] uppercase leading-[0.86] tracking-[-0.02em]">
        {service.title}
      </h2>

      <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
        {service.description}
      </p>

      <ul className="mt-7 flex max-w-xl flex-wrap gap-2">
        {service.tags.map((tag) => (
          <li
            key={tag}
            className="border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      <a
        href="#contacto"
        className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground transition-colors hover:text-accent"
      >
        Cuéntanos qué necesitas
        <ArrowUpRight className="size-3.5" />
      </a>
    </div>
  );
}

export function Services() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const canPin = useMediaQuery(
    "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  );

  useEffect(() => {
    if (!canPin) return;

    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const index = Math.min(
            site.services.length - 1,
            Math.floor(self.progress * site.services.length),
          );

          setActive((previous) => (previous === index ? previous : index));

          if (bar.current) {
            gsap.set(bar.current, { scaleX: self.progress });
          }
        },
      });
    }, el);

    return () => ctx.revert();
  }, [canPin]);

  return (
    <section
      ref={root}
      id="servicios"
      className="services scroll-mt-28 border-t border-line"
    >
      <div className="services-sticky">
        {/* Horizontal scroll version */}
        <div className="services-horizontal absolute inset-0 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_52%,rgba(194,197,203,0.14),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-15" />

          <div className="absolute inset-x-0 top-0 z-20 px-6 pt-28 lg:px-10">
            <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                Servicios / 03
              </div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(site.services.length).padStart(2, "0")}
              </p>
            </div>
          </div>

          <div className="mx-auto flex h-full max-w-[1600px] items-center px-6 pt-24 lg:px-10">
            <div className="grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div className="hidden lg:block">
                <ServiceVisual index={active} />
              </div>

              <div>
                <ServiceContent index={active} />
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 right-6 z-20 flex items-center gap-4 lg:right-10">
            <div className="h-px w-36 bg-line">
              <div
                ref={bar}
                className="h-full origin-left scale-x-0 bg-accent"
              />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(site.services.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Vertical version: mobile + reduced motion */}
        <div className="services-vertical px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Servicios / 03
            </div>

            <h2 className="mt-6 font-display text-[clamp(2.6rem,9vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.02em]">
              Lo que <span className="text-accent">construimos.</span>
            </h2>

            <div className="mt-14 space-y-16">
              {site.services.map((service, index) => (
                <div key={service.title}>
                  <ServiceVisual index={index} compact />

                  <div className="mt-4">
                    <div className="flex items-center gap-4">
                      <span className="flex size-11 items-center justify-center rounded-full border border-line font-mono text-[10px] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-3xl uppercase leading-none tracking-[-0.01em]">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contacto"
              className="mt-12 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
            >
              Cuéntanos qué necesitas
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
