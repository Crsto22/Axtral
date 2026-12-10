"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  FileText,
  MessageCircle,
  Package,
  ShoppingBag,
} from "lucide-react";
import { site } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cx } from "@/lib/utils";

const AUTOMATION_STEPS = [
  { label: "Consulta", icon: MessageCircle },
  { label: "Pedido", icon: ShoppingBag },
  { label: "Inventario", icon: Package },
  { label: "Factura", icon: FileText },
];

export function FinalCta() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setStep((previous) => (previous + 1) % AUTOMATION_STEPS.length);
    }, 1800);

    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hablemos"
      className="cta-final relative overflow-hidden border-t border-line"
    >
      <div aria-hidden="true" className="cta-glow absolute inset-0" />
      <div aria-hidden="true" className="cta-rays absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 right-0 select-none font-display text-[clamp(8rem,18vw,17rem)] uppercase leading-none tracking-[-0.04em] text-foreground/[0.045]"
      >
        {site.year}
      </span>

      <div className="relative z-10 mx-auto max-w-[1700px] px-6 pt-24 lg:px-10">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            Hablemos / 08
          </div>

          <div className="hidden text-right xl:block">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Servicios
            </p>
            <ul className="mt-2 space-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/65">
              {site.services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-12 xl:grid-cols-[1fr_auto_1fr] xl:gap-8">
          <Reveal className="order-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              Lima, Perú
            </p>

            <h2 className="mt-5 font-display text-[clamp(3.2rem,7vw,7rem)] uppercase leading-[0.82] tracking-[-0.025em]">
              Empecemos
              <br />
              <span className="text-accent">por hablar.</span>
            </h2>

            <ButtonLink
              href="#contacto"
              size="lg"
              className="mt-8 justify-between"
            >
              Escríbenos
              <span className="flex size-7 items-center justify-center rounded-full bg-white/15">
                <ArrowUpRight className="size-3.5" />
              </span>
            </ButtonLink>
          </Reveal>

          <Reveal className="order-2 justify-self-center" delay={0.1}>
            <div className="final-phone relative mx-auto w-[250px] sm:w-[290px]">
              <div className="rounded-[46px] bg-[linear-gradient(145deg,#2c3a5c,#03040a_45%,#1b2742)] p-[3px] shadow-[0_60px_140px_-40px_rgba(0,0,0,0.95)]">
                <div className="overflow-hidden rounded-[43px] bg-[#05070f] p-[6px]">
                  <div className="relative flex aspect-[9/19] w-full flex-col overflow-hidden rounded-[37px] bg-[#05070f] px-5 pb-5 pt-12">
                    <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />

                    <div className="flex aspect-square w-28 items-center justify-center rounded-[26px] bg-foreground">
                      <Image
                        src="/logos/axtral-mark.png"
                        alt=""
                        width={512}
                        height={383}
                        className="w-20 invert"
                      />
                    </div>

                    <div className="mt-7 flex items-baseline justify-between">
                      <span className="font-display text-3xl uppercase leading-none">
                        Axtral
                      </span>
                      <span className="font-mono text-[9px] text-muted">
                        [01]
                      </span>
                    </div>

                    <div className="mt-5 h-px w-full bg-line" />

                    <p className="mt-4 text-[11px] leading-relaxed text-muted">
                      Ideas, diseño y código en el mismo equipo.
                    </p>

                    <a
                      href="#contacto"
                      className="mt-6 flex items-center justify-between rounded-full bg-foreground px-4 py-2.5 text-background"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em]">
                        Empezar
                      </span>
                      <span className="flex size-7 items-center justify-center rounded-full bg-background text-foreground">
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </a>

                    <div className="mt-auto flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.18em] text-muted/50">
                      <span>Axtral</span>
                      <span>{site.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal
            className="order-3 justify-self-stretch xl:justify-self-end"
            delay={0.2}
          >
            <div className="final-card w-full max-w-[360px] rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-4 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl xl:max-w-[350px]">
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Operación
                </span>
                <span className="font-mono text-[8px] tracking-[0.16em] text-muted/60">
                  01 / 04
                </span>
              </div>

              <h3 className="mt-4 font-sans text-2xl font-black leading-[1.05] tracking-[-0.03em]">
                Tu operación,{" "}
                <span className="text-muted">más liviana.</span>
              </h3>

              <ul className="relative mt-4 space-y-1">
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-[17px] top-3 w-px bg-line"
                />

                {AUTOMATION_STEPS.map((item, index) => {
                  const Icon = item.icon;
                  const active = index === step;

                  return (
                    <li
                      key={item.label}
                      className={cx(
                        "relative flex items-center gap-3 rounded-lg px-2 py-2 transition-colors duration-300",
                        active ? "bg-foreground/[0.06]" : "",
                      )}
                    >
                      <span
                        className={cx(
                          "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border bg-[#05070f] transition-colors duration-300",
                          active
                            ? "border-accent text-accent"
                            : "border-line text-muted/55",
                        )}
                      >
                        <Icon className="size-3.5" />
                      </span>

                      <span
                        className={cx(
                          "font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-300",
                          active ? "text-foreground" : "text-muted/55",
                        )}
                      >
                        {item.label}
                      </span>

                      {active && (
                        <span className="ml-auto size-1.5 rounded-full bg-accent" />
                      )}
                    </li>
                  );
                })}
              </ul>

              <p className="mt-4 text-[10px] leading-relaxed text-muted/60">
                Flujos que trabajan por ti.
              </p>

              <div className="mt-3 h-px w-full bg-line">
                <div
                  className="h-full bg-accent transition-all duration-500"
                  style={{
                    width: `${((step + 1) / AUTOMATION_STEPS.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-16 -mx-6 lg:-mx-10">
          <Marquee
            items={[
              "Presencia web",
              "Páginas de conversión",
              "Sistemas a medida",
              "Productos móviles",
              "IA aplicada",
              "Identidad digital",
            ]}
          />
          <Marquee
            reverse
            items={[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind",
              "Node.js",
              "Figma",
            ]}
          />
        </div>
      </div>
    </section>
  );
}
