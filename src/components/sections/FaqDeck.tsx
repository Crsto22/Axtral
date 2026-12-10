"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, MousePointer2 } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";
import { getLenis } from "@/lib/lenis";
import { site } from "@/content/site";
import { cx } from "@/lib/utils";

type FaqItem = (typeof site.faqDeck)[number];

const TONES: Record<string, string> = {
  cream: "bg-foreground text-background",
  ink: "bg-[#0b0b0c] text-foreground",
  grey: "bg-[#b9b9b4] text-background",
};

const QUOTE_PLANS = [
  { name: "Catálogo", price: "S/ 400 – 1,200", note: "Hasta 40 productos" },
  { name: "Página", price: "S/ 600 – 1,400", note: "Una sola página" },
  { name: "Presencia", price: "S/ 900 – 2,400", note: "Hasta 6 secciones" },
  { name: "Sistema", price: "A medida", note: "Propuesta cerrada" },
];

const TIMELINE_PHASES = [
  { label: "Arranque", start: 1, span: 2 },
  { label: "Ruta", start: 2, span: 3 },
  { label: "Diseño", start: 4, span: 3 },
  { label: "Código", start: 7, span: 3 },
  { label: "Salida", start: 9, span: 2 },
];

const now = () => performance.now();

function AnimatedPrice({ value }: { value: string }) {
  const numbers = value.match(/\d[\d,]*/g)?.map((part) => Number(part.replace(/,/g, ""))) ?? [];
  const hasNumbers = numbers.length >= 2;
  const firstTarget = numbers[0] ?? 0;
  const secondTarget = numbers[1] ?? 0;
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const displayRef = useRef({
    first: firstTarget,
    second: secondTarget,
  });
  const [display, setDisplay] = useState({
    first: firstTarget,
    second: secondTarget,
  });

  useEffect(() => {
    if (!hasNumbers || reducedMotion) return;

    const state = { ...displayRef.current };

    const tween = gsap.to(state, {
      first: firstTarget,
      second: secondTarget,
      duration: 0.7,
      ease: "power2.out",
      onUpdate: () => {
        const next = {
          first: Math.round(state.first),
          second: Math.round(state.second),
        };
        displayRef.current = next;
        setDisplay(next);
      },
    });

    return () => {
      tween.kill();
    };
  }, [firstTarget, secondTarget, hasNumbers, reducedMotion]);

  if (!hasNumbers) {
    return (
      <span key={value} className="faq-number-in inline-block">
        {value}
      </span>
    );
  }

  const shown = reducedMotion
    ? { first: firstTarget, second: secondTarget }
    : display;

  return (
    <span className="inline-flex items-baseline">
      <span className="mr-1 text-background/45">S/</span>
      <span>{shown.first.toLocaleString("en-US")}</span>
      <span className="mx-1 text-background/35">–</span>
      <span>{shown.second.toLocaleString("en-US")}</span>
    </span>
  );
}

function QuoteWidget() {
  const root = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLSpanElement>(null);
  const [selected, setSelected] = useState(1);
  const plan = QUOTE_PLANS[selected];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rootEl = root.current;
    const cursorEl = cursor.current;
    const ringEl = ring.current;
    if (!rootEl || !cursorEl || !ringEl) return;

    const options = Array.from(
      rootEl.querySelectorAll<HTMLElement>("[data-quote-option]"),
    );
    if (options.length < 4) return;

    const moveTo = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      const base = rootEl.getBoundingClientRect();
      return {
        x: rect.left - base.left + rect.width * 0.72,
        y: rect.top - base.top + rect.height / 2,
      };
    };

    const clickRing = () =>
      gsap.fromTo(
        ringEl,
        { scale: 0, opacity: 0.7 },
        { scale: 2.2, opacity: 0, duration: 0.45, ease: "power2.out" },
      );

    const target = (element: HTMLElement) => ({
      x: () => moveTo(element).x,
      y: () => moveTo(element).y,
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        defaults: { ease: "power3.inOut" },
      });

      gsap.set(cursorEl, { x: 230, y: 14, opacity: 0 });

      tl.to(cursorEl, { opacity: 1, duration: 0.3 }, 0.7)
        .to(cursorEl, { ...target(options[2]), duration: 0.8 })
        .add(clickRing, "-=0.05")
        .call(() => setSelected(2))
        .to(cursorEl, { ...target(options[3]), duration: 0.7 })
        .add(clickRing, "-=0.05")
        .call(() => setSelected(3))
        .to(cursorEl, { ...target(options[1]), duration: 0.7 })
        .add(clickRing, "-=0.05")
        .call(() => setSelected(1))
        .to(cursorEl, { ...target(options[0]), duration: 0.7 })
        .add(clickRing, "-=0.05")
        .call(() => setSelected(0))
        .to(cursorEl, { opacity: 0, duration: 0.35 }, "+=0.6");
    }, rootEl);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="relative flex h-full flex-col rounded-xl border border-background/15 bg-background/[0.05] p-4 text-background"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-background/50">
          Tu rango
        </span>
        <span
          key={plan.name}
          className="faq-number-in rounded-full bg-background px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-foreground"
        >
          {plan.name}
        </span>
      </div>

      <p className="mt-3 font-sans text-4xl font-black tracking-[-0.06em]">
        <AnimatedPrice value={plan.price} />
      </p>
      <p className="mt-1 text-[10px] text-background/45">{plan.note}</p>

      <input
        type="range"
        min={0}
        max={QUOTE_PLANS.length - 1}
        step={1}
        value={selected}
        onChange={(event) => setSelected(Number(event.target.value))}
        className="faq-range mt-4 w-full"
        aria-label="Tipo de proyecto"
      />

      <div className="mt-1 flex justify-between font-mono text-[7px] uppercase tracking-[0.1em] text-background/35">
        {QUOTE_PLANS.map((item) => (
          <span key={item.name}>{item.name.split(" ")[0]}</span>
        ))}
      </div>

      <div className="mt-4 flex-1 space-y-1.5">
        {QUOTE_PLANS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            data-quote-option
            onClick={() => setSelected(index)}
            className={cx(
              "flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[11px] transition-colors",
              index === selected
                ? "border-background/40 bg-background/10 font-semibold"
                : "border-transparent text-background/55 hover:bg-background/5",
            )}
          >
            <span className="flex items-center gap-2">
              <span
                className={cx(
                  "size-1.5 rounded-full",
                  index === selected ? "bg-background" : "bg-background/25",
                )}
              />
              {item.name}
            </span>
            <span className="font-mono text-[9px]">{item.price}</span>
          </button>
        ))}
      </div>

      <div
        ref={cursor}
        className="pointer-events-none absolute left-0 top-0 z-30 opacity-0"
      >
        <MousePointer2
          className="size-4 -translate-x-1 -translate-y-1"
          fill="currentColor"
        />
        <span
          ref={ring}
          className="absolute left-1.5 top-1.5 size-5 rounded-full border border-background/50"
        />
      </div>
    </div>
  );
}

function TimeWidget() {
  const root = useRef<HTMLDivElement>(null);
  const [day, setDay] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rootEl = root.current;
    if (!rootEl) return;

    const bars = Array.from(
      rootEl.querySelectorAll<HTMLElement>("[data-gantt-bar]"),
    );

    const progress = { value: 0 };
    let last = 0;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 });

      tl.fromTo(
        bars,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.7,
          stagger: 0.35,
          ease: "power2.out",
        },
        0,
      ).fromTo(
        progress,
        { value: 0 },
        {
          value: 10,
          duration: 6.2,
          ease: "none",
          onUpdate: () => {
            const next = Math.min(10, Math.max(1, Math.ceil(progress.value)));
            if (next !== last) {
              last = next;
              setDay(next);
            }
          },
        },
        0,
      );
    }, rootEl);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="flex h-full flex-col rounded-xl border border-background/15 bg-white/45 p-4 text-background"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-background/45">
            Proyecto · Cronograma
          </p>
          <p className="mt-1 font-sans text-2xl font-black tracking-[-0.05em]">
            Día{" "}
            <span key={day} className="faq-number-in inline-block">
              {String(day).padStart(2, "0")}
            </span>{" "}
            <span className="text-sm font-semibold text-background/45">
              de 10
            </span>
          </p>
        </div>

        <span className="rounded-full bg-background/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-background/55">
          En curso
        </span>
      </div>

      <div className="mt-3">
        <div className="grid grid-cols-[64px_1fr] gap-x-2">
          <span />
          <div className="flex">
            {Array.from({ length: 10 }).map((_, index) => (
              <span
                key={index}
                className="flex-1 text-center font-mono text-[7px] text-background/35"
              >
                {index + 1}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mt-1 space-y-1.5">
          {TIMELINE_PHASES.map((phase) => (
            <div
              key={phase.label}
              className="grid grid-cols-[64px_1fr] items-center gap-x-2"
            >
              <span className="truncate font-mono text-[7px] uppercase tracking-[0.08em] text-background/45">
                {phase.label}
              </span>

              <div className="faq-gantt-grid relative h-2.5 rounded-full bg-background/[0.06]">
                <span
                  data-gantt-bar
                  className={cx(
                    "absolute inset-y-0 rounded-full bg-background transition-opacity duration-300",
                    phase.start <= day ? "opacity-100" : "opacity-30",
                  )}
                  style={{
                    left: `${(phase.start - 1) * 10}%`,
                    width: `${phase.span * 10}%`,
                    transformOrigin: "left",
                  }}
                />
              </div>
            </div>
          ))}

          <div className="pointer-events-none absolute inset-y-0 left-[72px] right-0">
            <span
              className="absolute top-0 bottom-0 w-px bg-background"
              style={{ left: `${(day - 1) * 10}%` }}
            />
            <span
              className="absolute -top-1 -translate-x-1/2 rounded-sm bg-background px-1 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-foreground"
              style={{ left: `${(day - 1) * 10}%` }}
            >
              Hoy
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3">
        <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-background/35">
          Calendario
        </p>

        <div className="mt-1 grid grid-cols-5 gap-1">
          {Array.from({ length: 10 }).map((_, index) => {
            const number = index + 1;
            const isCurrent = number === day;
            const isPast = number < day;

            return (
              <span
                key={number}
                className={cx(
                  "flex h-7 items-center justify-center rounded-md border font-mono text-[9px]",
                  isCurrent
                    ? "border-background bg-background text-foreground"
                    : isPast
                      ? "border-background/10 bg-background/10 text-background/55"
                      : "border-background/10 text-background/30",
                )}
              >
                {String(number).padStart(2, "0")}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProcessWidget() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setStep((previous) => (previous + 1) % site.process.length);
    }, 1600);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col justify-center rounded-xl border border-background/15 bg-background/[0.05] p-4 text-background">
      <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-background/50">
        El recorrido
      </p>

      <div className="mt-3 space-y-1.5">
        {site.process.map((item, index) => {
          const isActive = index === step;

          return (
            <div
              key={item.title}
              className={cx(
                "flex items-center gap-3 rounded-lg border px-3 py-2 transition-all duration-300",
                isActive
                  ? "border-background/40 bg-background/10"
                  : "border-transparent opacity-50",
              )}
            >
              <span
                className={cx(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border text-[8px] transition-colors duration-300",
                  isActive
                    ? "border-background/40"
                    : "border-background/15 text-background/40",
                )}
              >
                {item.index}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="block truncate text-[11px] font-semibold">
                    {item.title}
                  </span>
                  {isActive && (
                    <span className="rounded-full bg-background px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-foreground">
                      En curso
                    </span>
                  )}
                </span>
                <span className="block text-[9px] text-background/45">
                  {item.range}
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StackWidget() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rootEl = root.current;
    if (!rootEl) return;

    const chips = rootEl.querySelectorAll<HTMLElement>("[data-stack-chip]");

    const ctx = gsap.context(() => {
      gsap.from(chips, {
        y: 10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
      });
    }, rootEl);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="flex h-full flex-col justify-center rounded-xl border border-background/15 bg-background/[0.05] p-5 text-background"
    >
      <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-background/50">
        Herramientas
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {[
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind",
          "Node.js",
          "Three.js",
          "IA",
          "Vercel",
        ].map((tech) => (
          <span
            key={tech}
            data-stack-chip
            className="border border-background/15 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-background/65"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-background/50">
        Código propio, sin dependencias cerradas. El proyecto queda en tus
        cuentas.
      </p>
    </div>
  );
}

function SupportWidget() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rootEl = root.current;
    if (!rootEl) return;

    const user = rootEl.querySelector<HTMLElement>("[data-chat-user]");
    const assistant = rootEl.querySelector<HTMLElement>(
      "[data-chat-assistant]",
    );
    const thanks = rootEl.querySelector<HTMLElement>("[data-chat-thanks]");
    const typing = rootEl.querySelector<HTMLElement>("[data-chat-typing]");
    const chars = rootEl.querySelectorAll<HTMLElement>("[data-chat-char]");
    const caret = rootEl.querySelector<HTMLElement>("[data-chat-caret]");

    if (!user || !assistant || !thanks || !typing || !caret) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 });

      tl.set([user, assistant, thanks], { opacity: 0, y: 10 }, 0)
        .set(chars, { opacity: 0 }, 0)
        .set(caret, { opacity: 1 }, 0)
        .set(typing, { opacity: 0 }, 0)
        .to(user, { opacity: 1, y: 0, duration: 0.35 }, 0.2)
        .to(typing, { opacity: 1, duration: 0.2 }, 1.15)
        .to(typing, { opacity: 0, duration: 0.2 }, 2.25)
        .to(assistant, { opacity: 1, y: 0, duration: 0.3 }, 2.35)
        .to(
          chars,
          {
            opacity: 1,
            duration: 0.01,
            stagger: 0.022,
            ease: "none",
          },
          2.5,
        )
        .to(caret, { opacity: 0, duration: 0.2 }, "+=0.2")
        .to(thanks, { opacity: 1, y: 0, duration: 0.35 }, "+=0.1")
        .to([user, assistant, thanks], { opacity: 0, duration: 0.3 }, "+=1.6")
        .to({}, { duration: 0.4 });
    }, rootEl);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="flex h-full flex-col justify-center rounded-xl border border-line bg-white/[0.03] p-4"
    >
      <div
        data-chat-user
        className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-foreground px-3 py-2 text-[11px] text-background motion-safe:opacity-0"
      >
        ¿Puedo editar el contenido yo mismo?
      </div>

      <div
        data-chat-typing
        className="mr-auto mt-2 flex items-center gap-1 rounded-2xl rounded-tl-sm border border-line bg-surface-strong px-3 py-2.5 opacity-0"
      >
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="faq-dot size-1 rounded-full bg-foreground/50"
            style={{ animationDelay: `${index * 0.15}s` }}
          />
        ))}
      </div>

      <div
        data-chat-assistant
        className="mr-auto mt-2 max-w-[88%] rounded-2xl rounded-tl-sm border border-line bg-surface-strong px-3 py-2 text-[11px] text-foreground/75 motion-safe:opacity-0"
      >
        <span className="whitespace-pre-wrap">
          {"Sí. Te dejamos una guía y te acompañamos los primeros 30 días."
            .split("")
            .map((character, index) => (
              <span key={index} data-chat-char>
                {character}
              </span>
            ))}
          <span
            data-chat-caret
            className="ml-0.5 inline-block h-3 w-1 translate-y-0.5 bg-foreground/50 opacity-0"
          />
        </span>
      </div>

      <div
        data-chat-thanks
        className="ml-auto mt-2 rounded-2xl rounded-tr-sm bg-foreground px-3 py-2 text-[11px] text-background motion-safe:opacity-0"
      >
        Gracias 🙌
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
        <span className="size-1.5 rounded-full bg-accent" />
        Respuesta en menos de 24 h
      </div>
    </div>
  );
}

function CustomWidget() {
  return (
    <div className="flex h-full flex-col items-center justify-center rounded-xl border border-background/15 bg-background/[0.05] p-5 text-center text-background">
      <span className="font-display text-4xl uppercase leading-none">A medida</span>
      <p className="mt-3 max-w-[190px] text-[11px] leading-relaxed text-background/55">
        Una solución construida alrededor de tu operación, no al revés.
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {["Web apps", "Paneles", "APIs", "IA"].map((tag) => (
          <span
            key={tag}
            className="border border-background/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-background/60"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function PanelWidget({ item }: { item: FaqItem }) {
  if (item.kind === "quote") return <QuoteWidget />;
  if (item.kind === "time") return <TimeWidget />;
  if (item.kind === "process") return <ProcessWidget />;
  if (item.kind === "stack") return <StackWidget />;
  if (item.kind === "support") return <SupportWidget />;
  return <CustomWidget />;
}

function Panel({ item, index }: { item: FaqItem; index: number }) {
  const light = item.theme === "light";

  return (
    <div
      className={cx(
        "faq-panel-shell faq-panel-in flex h-full flex-col rounded-[22px] p-5",
        light
          ? "bg-foreground text-background"
          : "bg-[#0b0b0c] text-foreground",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span
          className={cx(
            "flex size-8 items-center justify-center rounded-full border font-mono text-[9px]",
            light
              ? "border-background/25 text-background/65"
              : "border-line text-accent",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={cx(
            "font-mono text-[8px] uppercase tracking-[0.2em]",
            light ? "text-background/35" : "text-muted",
          )}
        >
          {item.tab}
        </span>
      </div>

      <div className="faq-panel-grid mt-4 grid flex-1 grid-cols-[0.9fr_1.1fr] gap-5">
        <div className="min-h-0">
          <PanelWidget item={item} />
        </div>

        <div className="flex flex-col justify-center">
          <h3
            className={cx(
              "font-sans text-2xl font-black tracking-[-0.03em] xl:text-3xl",
              light ? "text-background" : "text-foreground",
            )}
          >
            {item.question}
          </h3>

          <p
            className={cx(
              "mt-2 text-xs leading-relaxed",
              light ? "text-background/60" : "text-muted",
            )}
          >
            {item.description}
          </p>

          <ul className="mt-3 space-y-1.5">
            {item.bullets.map((bullet) => (
              <li
                key={bullet}
                className={cx(
                  "flex items-start gap-2 text-[11px]",
                  light ? "text-background/70" : "text-foreground/70",
                )}
              >
                <Check
                  className={cx(
                    "mt-0.5 size-3 shrink-0",
                    light ? "text-background/45" : "text-accent",
                  )}
                />
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between gap-4">
            <span
              className={cx(
                "font-mono text-[8px] uppercase tracking-[0.16em]",
                light ? "text-background/40" : "text-muted",
              )}
            >
              {item.note}
            </span>

            <a
              href="#contacto"
              className={cx(
                "inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] transition-opacity hover:opacity-70",
                light ? "text-background" : "text-foreground",
              )}
            >
              Hablemos
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqDeck() {
  const root = useRef<HTMLElement>(null);
  const suppressUntil = useRef(0);
  const [active, setActive] = useState(0);

  const canPin = useMediaQuery(
    "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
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
          if (performance.now() < suppressUntil.current) return;

          const index = Math.min(
            site.faqDeck.length - 1,
            Math.floor(self.progress * site.faqDeck.length),
          );

          setActive((previous) => (previous === index ? previous : index));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [canPin]);

  const select = (index: number) => {
    setActive(index);
    suppressUntil.current = now() + 1300;

    if (!canPin || !root.current) return;

    const el = root.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const max = Math.max(0, el.offsetHeight - window.innerHeight);
    const target = top + (max * (index + 0.5)) / site.faqDeck.length;
    const lenis = getLenis();

    if (lenis) {
      lenis.scrollTo(target, { duration: 1.1 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  const current = site.faqDeck[active] ?? site.faqDeck[0];

  return (
    <section
      ref={root}
      id="faq"
      className="faq-deck scroll-mt-28 border-t border-line"
    >
      <div className="faq-sticky">
        {/* Desktop deck */}
        <div className="faq-desktop relative h-full overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(194,197,203,0.12),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-10" />

          <div className="relative mx-auto flex h-full max-w-[1600px] flex-col px-6 pt-24 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Dudas / 05
                </div>

                <h2 className="mt-4 bg-gradient-to-b from-foreground via-foreground/85 to-foreground/20 bg-clip-text font-display text-[clamp(3rem,5.5vw,5.5rem)] uppercase leading-[0.9] tracking-[-0.02em] text-transparent">
                  Dudas.
                </h2>
              </div>

              <div className="max-w-xs">
                <p className="text-sm leading-relaxed text-muted">
                  Lo que suele preguntarse antes de empezar. Si falta algo, lo
                  hablamos.
                </p>
                <a
                  href="#contacto"
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                >
                  Cuéntanos
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="faq-deck-row mt-8 flex h-[460px] gap-2">
              {site.faqDeck.map((item, index) => {
                const isActive = index === active;

                return (
                  <div
                    key={item.tab}
                    className={cx(
                      "faq-item",
                      isActive ? "faq-item-active" : "faq-item-idle",
                    )}
                  >
                    {isActive ? (
                      <div key={active} className="h-full">
                        <Panel item={item} index={index} />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => select(index)}
                        aria-label={`Abrir ${item.tab}`}
                        className={cx(
                          "faq-spine group h-full w-full",
                          TONES[item.tone],
                        )}
                      >
                        <span className="font-mono text-[9px] tracking-[0.16em]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="faq-spine-label">
                          {item.tab}
                        </span>

                        <span className="flex size-7 items-center justify-center rounded-full border border-current/20 text-sm transition-transform duration-300 group-hover:rotate-90">
                          +
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-auto flex items-center gap-4 pb-6">
              <div className="flex items-center gap-1.5">
                {site.faqDeck.map((item, index) => (
                  <span
                    key={item.tab}
                    className={cx(
                      "h-1 w-7 transition-colors duration-300",
                      index <= active ? "bg-accent" : "bg-line",
                    )}
                  />
                ))}
              </div>

              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                <span key={active} className="faq-number-in inline-block">
                  {String(active + 1).padStart(2, "0")}
                </span>{" "}
                / {String(site.faqDeck.length).padStart(2, "0")}
              </span>

              <span
                key={`tab-${active}`}
                className="faq-number-in font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/70"
              >
                {current.tab}
              </span>

              <span className="ml-auto hidden font-mono text-[9px] uppercase tracking-[0.16em] text-muted lg:inline">
                Desplázate para cambiar de tema, o elige uno.
              </span>
            </div>
          </div>
        </div>

        {/* Mobile / reduced motion accordion */}
        <div className="faq-mobile px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              Dudas / 05
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.6rem,9vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.02em]">
              Dudas.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Lo que suele preguntarse antes de empezar. Si falta algo, lo
              hablamos.
            </p>

            <div className="mt-10 border-t border-line">
              {site.faqDeck.map((item, index) => {
                const isActive = index === active;

                return (
                  <div key={item.tab} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-expanded={isActive}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[9px] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-sans text-lg font-bold tracking-[-0.02em]">
                          {item.tab}
                        </span>
                      </span>

                      <span
                        className={cx(
                          "flex size-8 items-center justify-center rounded-full border text-sm transition-transform duration-300",
                          isActive
                            ? "rotate-45 border-accent text-accent"
                            : "border-line text-muted",
                        )}
                      >
                        +
                      </span>
                    </button>

                    {isActive && (
                      <div className="pb-6">
                        <Panel item={item} index={index} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
