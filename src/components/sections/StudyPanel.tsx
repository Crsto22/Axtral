import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function StudyPanel() {
  return (
    <section
      id="estudio"
      className="relative flex min-h-svh scroll-mt-28 flex-col justify-center overflow-hidden border-t border-line px-6 py-24 lg:px-10 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[6vw] top-1/2 z-0 hidden w-[36vw] max-w-[560px] -translate-y-1/2 opacity-[0.07] md:block"
      >
        <Image
          src="/logos/axtral-mark.png"
          alt=""
          width={512}
          height={383}
          className="h-auto w-full"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <Reveal className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
          <span className="size-1.5 rounded-full bg-accent" />
          Estudio / 01
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-8 max-w-5xl font-display text-[clamp(2.2rem,4.6vw,4.4rem)] uppercase leading-[0.95] tracking-[-0.01em]">
            No perseguimos tendencias.{" "}
            <span className="text-muted">
              Construimos piezas que resuelven: webs con criterio, sistemas con
              orden y productos que se sienten bien.
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-line pt-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              {site.location}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              {site.year}©
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              {site.availability}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
