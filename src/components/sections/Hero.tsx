"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroCanvas } from "@/components/three/HeroCanvas";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    let intro: ReturnType<typeof gsap.context> | undefined;

    const playIntro = () => {
      intro = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.from(
          "[data-hero-line]",
          { yPercent: 115, duration: 1.2, stagger: 0.08 },
          0.05,
        )
          .from(
            "[data-hero-kicker]",
            { opacity: 0, y: 14, duration: 0.8 },
            0.3,
          )
          .from(
            "[data-hero-copy]",
            { opacity: 0, y: 18, duration: 0.9 },
            0.45,
          )
          .from(
            "[data-hero-foot]",
            { opacity: 0, y: 16, duration: 0.8 },
            0.65,
          )
          .from(
            "[data-hero-watermark]",
            { opacity: 0, duration: 1.6 },
            0.1,
          )
          .from(
            "[data-hero-canvas]",
            { opacity: 0, duration: 1.4 },
            0,
          );
      }, el);
    };

    if (document.documentElement.dataset.intro === "done") {
      playIntro();
    } else {
      window.addEventListener("axtral:intro", playIntro, { once: true });
    }

    const scroll = gsap.context(() => {
      gsap.to("[data-hero-content]", {
        yPercent: -16,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-watermark]", {
        yPercent: -22,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-hero-canvas]", {
        opacity: 0.18,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

    return () => {
      window.removeEventListener("axtral:intro", playIntro);
      intro?.revert();
      scroll.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id="inicio"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden px-6 pb-10 pt-32 lg:px-10 lg:pb-12"
    >
      <HeroCanvas />

      <span
        data-hero-watermark
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute right-[-3vw] top-[18%] z-0 hidden select-none font-display text-[24vw] uppercase leading-none tracking-[-0.05em] md:block"
      >
        axtral
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="grid-lines absolute inset-0 opacity-30" />
      </div>

      <div
        data-hero-content
        className="relative z-10 mx-auto w-full max-w-[1600px]"
      >
        <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
          <span className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
            {site.availability}
          </span>
          <span>{site.year}©</span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:items-end">
          <div>
            <p
              data-hero-kicker
              className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted"
            >
              [ Lima, Perú ]
            </p>

            <h1 className="mt-5 font-display text-[clamp(3.6rem,10.5vw,9.5rem)] uppercase leading-[0.86] tracking-[-0.025em]">
              <span className="block overflow-hidden pb-[0.1em] pt-[0.14em] -mt-[0.14em]">
                <span data-hero-line className="block">
                  diseñamos
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block text-accent">
                  lo que sigue.
                </span>
              </span>
            </h1>
          </div>

          <div data-hero-copy className="max-w-sm lg:pb-3">
            <p className="text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink
                href="#contacto"
                size="lg"
                className="justify-between"
              >
                {site.ctas.project}
                <ArrowUpRight className="size-4" />
              </ButtonLink>
              <ButtonLink
                href="#estudio"
                variant="ghost"
                size="lg"
                className="justify-between"
              >
                {site.ctas.explore}
                <ArrowDown className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </div>

        <div
          data-hero-foot
          className="mt-12 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {site.services.map((service, index) => (
              <li
                key={service.title}
                className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted"
              >
                <span className="text-accent">0{index + 1}</span>
                {service.title}
              </li>
            ))}
          </ul>

          <a
            href="#estudio"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
          >
            Desplázate
            <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
