"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { Wordmark } from "@/components/ui/Wordmark";
import { getLenis } from "@/lib/lenis";
import { cx } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.classList.add("overflow-hidden");

    return () => {
      lenis?.start();
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cx(
            "mx-auto flex items-center justify-between gap-6 transition-all duration-500",
            scrolled
              ? "mt-3 max-w-5xl rounded-full border border-line bg-background/70 px-4 py-2.5 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-5"
              : "mt-0 max-w-[1600px] border-b border-transparent px-6 py-5 lg:px-10",
          )}
        >
          <Link
            href="#inicio"
            aria-label="Axtral — ir al inicio"
            className="transition-opacity hover:opacity-80"
          >
            <Wordmark priority />
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-9 md:flex"
          >
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contacto"
              className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-background transition-colors hover:bg-[#dadde2] md:inline-flex"
            >
              {site.ctas.quote}
              <ArrowUpRight className="size-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-foreground/30 md:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-[120] flex flex-col bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Wordmark />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line transition-colors hover:border-foreground/30"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav
              aria-label="Navegación móvil"
              className="flex flex-1 flex-col justify-center px-6"
            >
              {site.nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + index * 0.06,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-baseline gap-4 border-b border-line py-5 font-display text-5xl uppercase leading-none tracking-[-0.02em]"
                >
                  <span className="font-mono text-[9px] tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="px-6 pb-10">
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-between rounded-full bg-accent px-6 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-background"
              >
                {site.ctas.quote}
                <ArrowUpRight className="size-4" />
              </a>

              <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                {site.location} — {site.year}©
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
