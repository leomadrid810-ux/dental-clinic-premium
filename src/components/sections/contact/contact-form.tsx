"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { contactSchema, type ContactSchema } from "@/lib/validations/contact-schema";
import { services } from "@/content/services";
import type { ContactApiResponse } from "@/types/forms";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactSchema>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactSchema) {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: ContactApiResponse = await response.json();

      if (!response.ok || !data.ok) {
        toast.error(data.message || "No hemos podido enviar tu mensaje.");
        return;
      }

      toast.success(data.message);
      reset();
    } catch {
      toast.error("No hemos podido enviar tu mensaje. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Nombre</Label>
          <Input
            id="name"
            className="mt-2 h-11"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" role="alert" className="mt-1.5 text-sm text-destructive">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="phone">Teléfono</Label>
          <Input
            id="phone"
            type="tel"
            className="mt-2 h-11"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" role="alert" className="mt-1.5 text-sm text-destructive">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          className="mt-2 h-11"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="email-error" role="alert" className="mt-1.5 text-sm text-destructive">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="service">Tratamiento de interés</Label>
        <select
          id="service"
          className="mt-2 h-11 w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "service-error" : undefined}
          defaultValue=""
          {...register("service")}
        >
          <option value="" disabled>
            Selecciona un tratamiento
          </option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Otro">Otro / no lo sé todavía</option>
        </select>
        {errors.service ? (
          <p id="service-error" role="alert" className="mt-1.5 text-sm text-destructive">
            {errors.service.message}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="message">Mensaje</Label>
        <Textarea
          id="message"
          rows={4}
          className="mt-2"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-1.5 text-sm text-destructive">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" className="h-12 w-full rounded-md text-base sm:w-auto sm:px-8" disabled={isSubmitting}>
        {isSubmitting ? "Enviando…" : "Enviar mensaje"}
      </Button>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Respondemos en menos de 24 horas laborables.
      </p>
    </form>
  );
}
