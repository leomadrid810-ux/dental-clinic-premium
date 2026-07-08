"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { GalleryIllustration } from "@/components/brand/illustrations";
import type { GalleryImage } from "@/types/content";

export function GalleryLightbox({ images }: { images: GalleryImage[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeImage = images.find((image) => image.id === activeId) ?? null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {images.map((image) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveId(image.id)}
            className="group overflow-hidden rounded-lg border border-border"
          >
            <GalleryIllustration
              scene={image.src}
              className="aspect-4/3 w-full transition-transform duration-500 group-hover:scale-105"
            />
            <span className="sr-only">Ver {image.alt}</span>
          </button>
        ))}
      </div>

      <Dialog open={activeImage !== null} onOpenChange={(open) => !open && setActiveId(null)}>
        <DialogContent className="max-w-2xl">
          {activeImage ? (
            <>
              <DialogTitle className="sr-only">{activeImage.alt}</DialogTitle>
              <DialogDescription className="sr-only">
                Vista ampliada de la galería de Clínica Dental Arce
              </DialogDescription>
              <GalleryIllustration scene={activeImage.src} className="w-full rounded-md" />
              <p className="mt-2 text-sm text-muted-foreground">{activeImage.alt}</p>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
