"use client";

import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import type { Testimonial } from "@/types/content";

export function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Carousel opts={{ align: "start", loop: true }} className="mt-14">
      <CarouselContent>
        {testimonials.map((testimonial) => (
          <CarouselItem key={testimonial.id} className="sm:basis-1/2 lg:basis-1/3">
            <figure className="flex h-full flex-col rounded-lg border border-border bg-card p-8">
              <Quote className="size-6 text-maple" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-pretty text-charcoal">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-medium text-charcoal">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.treatment} · paciente desde {testimonial.patientSince}
                </p>
              </figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex justify-center gap-3">
        <CarouselPrevious className="static translate-x-0 translate-y-0" />
        <CarouselNext className="static translate-x-0 translate-y-0" />
      </div>
    </Carousel>
  );
}
