import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact-schema";
import type { ContactApiResponse } from "@/types/forms";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json<ContactApiResponse>(
      { ok: false, message: "Revisa los datos del formulario." },
      { status: 400 },
    );
  }

  // Demo project: no real inbox/CRM integration. In production this would
  // send an email/CRM lead using result.data.
  return NextResponse.json<ContactApiResponse>({
    ok: true,
    message: "Hemos recibido tu mensaje. Te contactamos en menos de 24 horas laborables.",
  });
}
