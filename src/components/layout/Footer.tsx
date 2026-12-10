import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Wordmark } from "@/components/ui/Wordmark";

export function Footer() {
  return (
    <footer
      id="contacto"
      className="relative z-10 scroll-mt-28 border-t border-line bg-surface"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Wordmark />

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {site.description}
            </p>

            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-flex items-center gap-3 font-display text-2xl uppercase tracking-[-0.01em] transition-colors hover:text-accent"
            >
              {site.email}
              <ArrowUpRight className="size-5" />
            </a>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              Navegación
            </p>
            <ul className="mt-5 space-y-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              Servicios
            </p>
            <ul className="mt-5 space-y-3">
              {site.services.map((service) => (
                <li key={service.title} className="text-sm text-foreground/80">
                  {service.title}
                </li>
              ))}
            </ul>

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
              Redes
            </p>
            <ul className="mt-4 flex flex-wrap gap-4">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-accent"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            © {site.year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
            {site.location} — 12.0464° S / 77.0428° O
          </p>
        </div>
      </div>
    </footer>
  );
}
