import type { ReactNode } from "react";
import "./globals.css";
import { fraunces, instrumentSans } from "@/styles/fonts";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Toaster } from "@/components/ui/sonner";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { WhatsappButton } from "@/components/layout/whatsapp-button";
import { buildBaseMetadata } from "@/lib/seo";

export const metadata = buildBaseMetadata();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        <MotionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <WhatsappButton />
        </MotionProvider>
        <Toaster />
      </body>
    </html>
  );
}
