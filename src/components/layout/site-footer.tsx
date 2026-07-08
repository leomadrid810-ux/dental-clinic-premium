import Link from "next/link";
import { RingsMotif } from "@/components/brand/rings-motif";
import { footerNav } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <RingsMotif radii={[6, 12]} size={28} strokeWidth={1.5} />
              <span className="font-[family-name:var(--font-display)] text-lg font-medium">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-cream/70">
              Odontología familiar en {siteConfig.city} desde {siteConfig.foundingYear}.
            </p>
            {siteConfig.instagramUrl ? (
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Clínica Dental Arce"
                className="mt-5 inline-flex text-cream/70 hover:text-cream"
              >
                <InstagramGlyph className="size-5" />
              </a>
            ) : null}
          </div>

          <div>
            <h2 className="text-sm font-medium tracking-wide uppercase text-cream/60">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-cream/80 hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium tracking-wide uppercase text-cream/60">
              Contacto
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>{siteConfig.streetAddress}, {siteConfig.city}</li>
              <li>
                <a href={`tel:${siteConfig.phoneE164}`} className="hover:text-cream">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-cream">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/15 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-cream/50">
            {siteConfig.legalDisclaimer}{" "}
            <Link href="/aviso-legal" className="underline underline-offset-2 hover:text-cream/80">
              Leer aviso legal completo
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
