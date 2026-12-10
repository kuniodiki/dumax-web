import { NextResponse } from "next/server";
import {
  DEMO_SOLUTION_OPTIONS,
  type DemoApiResponse,
  type DemoRequestPayload,
} from "@/lib/demo-request";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /\d/g;

function sanitizeText(value: unknown, maxLength = 180): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: Partial<DemoRequestPayload>;

  try {
    body = (await request.json()) as Partial<DemoRequestPayload>;
  } catch {
    return NextResponse.json<DemoApiResponse>(
      {
        ok: false,
        deliveredViaServer: false,
        error: "No fue posible procesar los datos enviados.",
      },
      { status: 400 }
    );
  }

  // Anti-spam honeypot check
  if (body.websiteHoneypot && body.websiteHoneypot.trim().length > 0) {
    return NextResponse.json<DemoApiResponse>({
      ok: true,
      deliveredViaServer: true,
    });
  }

  const companyName = sanitizeText(body.companyName, 150);
  const applicantName = sanitizeText(body.applicantName, 150);
  const phone = sanitizeText(body.phone, 40);
  const companyEmail = sanitizeText(body.companyEmail, 160);
  const solutionInterest = sanitizeText(body.solutionInterest, 160);
  const hasCurrentGpsProvider = body.hasCurrentGpsProvider;

  const fieldErrors: Partial<Record<keyof DemoRequestPayload, string>> = {};

  if (companyName.length < 2) {
    fieldErrors.companyName = "Ingresa el nombre de la empresa.";
  }

  if (applicantName.length < 2) {
    fieldErrors.applicantName = "Ingresa el nombre del solicitante.";
  }

  const digitCount = (phone.match(PHONE_DIGITS_REGEX) ?? []).length;
  if (digitCount < 10) {
    fieldErrors.phone = "Ingresa un número telefónico válido a 10 dígitos.";
  }

  if (!EMAIL_REGEX.test(companyEmail)) {
    fieldErrors.companyEmail = "Ingresa un correo electrónico empresarial válido.";
  }

  const validSolutions: readonly string[] = DEMO_SOLUTION_OPTIONS;
  if (!solutionInterest || !validSolutions.includes(solutionInterest)) {
    fieldErrors.solutionInterest = "Selecciona el tipo de solución de tu interés.";
  }

  if (hasCurrentGpsProvider !== "si" && hasCurrentGpsProvider !== "no") {
    fieldErrors.hasCurrentGpsProvider =
      "Indica si actualmente cuentan con proveedor de GPS.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json<DemoApiResponse>(
      {
        ok: false,
        deliveredViaServer: false,
        error: "Revisa los campos marcados en el formulario.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const submissionRecord = {
    event: "demo_submit",
    submittedAt: new Date().toISOString(),
    companyName,
    applicantName,
    phone,
    companyEmail,
    solutionInterest,
    hasCurrentGpsProvider: hasCurrentGpsProvider === "si" ? "Sí" : "No",
  };

  console.info("[DUMAX Demo Request]", JSON.stringify(submissionRecord));

  const webhookUrl = process.env.DEMO_WEBHOOK_URL || process.env.CRM_API_ENDPOINT;
  let deliveredViaServer = false;

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.CRM_API_KEY) {
        headers.Authorization = `Bearer ${process.env.CRM_API_KEY}`;
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(submissionRecord),
      });

      deliveredViaServer = webhookResponse.ok;
    } catch (err) {
      console.error("[DUMAX Demo Webhook Error]", err);
    }
  }

  return NextResponse.json<DemoApiResponse>({
    ok: true,
    deliveredViaServer,
  });
}
