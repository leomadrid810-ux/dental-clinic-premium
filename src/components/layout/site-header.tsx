import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RingsMotif } from "@/components/brand/rings-motif";
import { mainNav } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="#main-content" className="flex items-center gap-2.5">
          <RingsMotif radii={[6, 12]} size={28} strokeWidth={1.5} />
          <span className="font-[family-name:var(--font-display)] text-lg font-medium text-charcoal">
            {siteConfig.brandName}
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-sage-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button nativeButton={false} render={<Link href="#contacto" />}>
            Pedir cita
          </Button>
        </div>

        <MobileNav items={[...mainNav, { label: "Contacto", href: "#contacto" }]} />
      </div>
    </header>
  );
}
