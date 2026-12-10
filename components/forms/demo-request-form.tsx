"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DEMO_SOLUTION_OPTIONS,
  DUMAX_CONTACT,
  type DemoApiResponse,
  type DemoRequestPayload,
  type HasGpsProviderOption,
} from "@/lib/demo-request";

type FieldErrors = Partial<Record<keyof DemoRequestPayload, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildFormattedMessage(data: DemoRequestPayload): string {
  const providerLabel =
    data.hasCurrentGpsProvider === "si"
      ? "Sí, actualmente contamos con proveedor"
      : "No, aún no contamos con proveedor";

  return [
    "Hola equipo DUMAX, solicito una demostración con los siguientes datos:",
    "",
    `• Empresa: ${data.companyName.trim()}`,
    `• Solicitante: ${data.applicantName.trim()}`,
    `• Teléfono: ${data.phone.trim()}`,
    `• Correo empresarial: ${data.companyEmail.trim()}`,
    `• Solución de mayor interés: ${data.solutionInterest}`,
    `• ¿Cuenta actualmente con proveedor de GPS?: ${providerLabel}`,
  ].join("\n");
}

export function DemoRequestForm() {
  const [companyName, setCompanyName] = useState("");
  const [applicantName, setApplicantName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [solutionInterest, setSolutionInterest] = useState("");
  const [hasCurrentGpsProvider, setHasCurrentGpsProvider] = useState<
    HasGpsProviderOption | ""
  >("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] =
    useState<DemoRequestPayload | null>(null);
  const [deliveredViaServer, setDeliveredViaServer] = useState(false);

  const validateClient = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (companyName.trim().length < 2) {
      nextErrors.companyName = "Ingresa el nombre de la empresa.";
    }
    if (applicantName.trim().length < 2) {
      nextErrors.applicantName = "Ingresa el nombre del solicitante.";
    }
    const digitCount = (phone.match(/\d/g) ?? []).length;
    if (digitCount < 10) {
      nextErrors.phone = "Ingresa un número telefónico válido a 10 dígitos.";
    }
    if (!EMAIL_REGEX.test(companyEmail.trim())) {
      nextErrors.companyEmail =
        "Ingresa un correo electrónico empresarial válido.";
    }
    if (!solutionInterest) {
      nextErrors.solutionInterest =
        "Selecciona el tipo de solución que más te interesa.";
    }
    if (hasCurrentGpsProvider !== "si" && hasCurrentGpsProvider !== "no") {
      nextErrors.hasCurrentGpsProvider =
        "Selecciona si actualmente cuentan con proveedor de GPS.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setFormError(null);
    const validationErrors = validateClient();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload: DemoRequestPayload = {
      companyName: companyName.trim(),
      applicantName: applicantName.trim(),
      phone: phone.trim(),
      companyEmail: companyEmail.trim(),
      solutionInterest,
      hasCurrentGpsProvider: hasCurrentGpsProvider as HasGpsProviderOption,
      websiteHoneypot,
    };

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as DemoApiResponse;

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setFormError(
          result.error ??
            "Ocurrió un inconveniente al validar la solicitud. Verifica tus datos."
        );
        setIsSubmitting(false);
        return;
      }

      setDeliveredViaServer(Boolean(result.deliveredViaServer));
      setSubmittedPayload(payload);
    } catch {
      // Even on transient network issue, allow direct WhatsApp/Email dispatch with validated payload
      setDeliveredViaServer(false);
      setSubmittedPayload(payload);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedPayload) {
    const formattedText = buildFormattedMessage(submittedPayload);
    const whatsappUrl = `https://wa.me/${DUMAX_CONTACT.whatsappE164}?text=${encodeURIComponent(
      formattedText
    )}`;
    const mailSubject = `Solicitud de demostración DUMAX — ${submittedPayload.companyName}`;
    const mailtoUrl = `mailto:${DUMAX_CONTACT.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(formattedText)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-border-light bg-surface-light p-7 sm:p-9 shadow-sm space-y-6"
      >
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-green/20 px-3 py-1 text-[12px] font-semibold text-text-primary">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-success"
            />
            <span>
              {deliveredViaServer
                ? "SOLICITUD REGISTRADA"
                : "DATOS LISTOS PARA ENVÍO DIRECTO"}
            </span>
          </div>

          <h2 className="text-h3 font-bold text-text-primary">
            {deliveredViaServer
              ? "Recibimos tu solicitud de demostración."
              : "Confirma el canal para enviar tu solicitud a un especialista."}
          </h2>

          <p className="text-body text-text-secondary leading-relaxed">
            {deliveredViaServer
              ? "Nuestro equipo comercial revisará la información de tu operación para ponerse en contacto contigo. Si deseas atención inmediata, también puedes iniciar conversación por WhatsApp."
              : "Tus respuestas ya están estructuradas. Elige WhatsApp o correo electrónico para enviarlas directamente al equipo comercial de DUMAX con un solo clic."}
          </p>
        </div>

        {/* Summary Box */}
        <div className="rounded-xl border border-border-light bg-bg-muted p-5 space-y-2.5 text-small">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <span className="text-text-muted block text-[12px]">Empresa</span>
              <span className="font-semibold text-text-primary">
                {submittedPayload.companyName}
              </span>
            </div>
            <div>
              <span className="text-text-muted block text-[12px]">
                Solicitante
              </span>
              <span className="font-semibold text-text-primary">
                {submittedPayload.applicantName}
              </span>
            </div>
            <div>
              <span className="text-text-muted block text-[12px]">
                Teléfono
              </span>
              <span className="font-medium text-text-primary">
                {submittedPayload.phone}
              </span>
            </div>
            <div>
              <span className="text-text-muted block text-[12px]">
                Correo empresarial
              </span>
              <span className="font-medium text-text-primary break-all">
                {submittedPayload.companyEmail}
              </span>
            </div>
          </div>
          <div className="pt-2 border-t border-border-light grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <span className="text-text-muted block text-[12px]">
                Solución de interés
              </span>
              <span className="font-medium text-text-primary">
                {submittedPayload.solutionInterest}
              </span>
            </div>
            <div>
              <span className="text-text-muted block text-[12px]">
                ¿Cuenta con proveedor de GPS?
              </span>
              <span className="font-medium text-text-primary">
                {submittedPayload.hasCurrentGpsProvider === "si" ? "Sí" : "No"}
              </span>
            </div>
          </div>
        </div>

        {/* Direct Dispatch Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3.5 rounded-[10px] font-medium text-[15px] bg-brand-green text-brand-black hover:brightness-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
          >
            <span>Enviar por WhatsApp ({DUMAX_CONTACT.whatsappDisplay})</span>
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={mailtoUrl}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3.5 rounded-[10px] font-medium text-[15px] bg-brand-black text-text-inverse hover:bg-brand-charcoal transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
          >
            <span>Enviar por correo ({DUMAX_CONTACT.email})</span>
          </a>
        </div>

        <div className="pt-2 border-t border-border-light flex items-center justify-between flex-wrap gap-3">
          <span className="text-small text-text-muted">
            ¿Prefieres llamar directamente?{" "}
            <a
              href={DUMAX_CONTACT.phoneHref}
              className="font-semibold text-text-primary hover:underline"
            >
              {DUMAX_CONTACT.phoneDisplay}
            </a>
          </span>
          <button
            type="button"
            onClick={() => setSubmittedPayload(null)}
            className="text-small font-medium text-text-secondary hover:text-text-primary underline cursor-pointer"
          >
            Editar respuestas
          </button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    "w-full min-h-[48px] rounded-[10px] bg-surface-light px-4 py-3 text-[16px] text-text-primary placeholder:text-text-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border-light bg-surface-light p-7 sm:p-9 shadow-sm space-y-6"
    >
      <div className="space-y-1.5">
        <h2 className="text-h3 font-bold text-text-primary">
          Datos de tu operación
        </h2>
        <p className="text-small text-text-secondary">
          Completa el cuestionario para preparar una demostración enfocada en las necesidades de tu empresa.
        </p>
      </div>

      {/* Honeypot field hidden from screen readers and real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="demo-company-website">Sitio web</label>
        <input
          id="demo-company-website"
          name="websiteHoneypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-small text-danger font-medium"
        >
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* 1. Nombre de la empresa */}
        <div className="space-y-2">
          <label
            htmlFor="demo-company-name"
            className="block text-small font-medium text-text-primary"
          >
            Nombre de la empresa <span className="text-danger">*</span>
          </label>
          <input
            id="demo-company-name"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            placeholder="Ej. Transportes del Norte S.A."
            value={companyName}
            onChange={(e) => {
              setCompanyName(e.target.value);
              if (errors.companyName) {
                setErrors((prev) => ({ ...prev, companyName: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "error-company-name" : undefined
            }
            className={`${inputBaseClass} border ${
              errors.companyName
                ? "border-danger"
                : "border-[#D6D9DC] focus-visible:border-brand-black"
            }`}
          />
          {errors.companyName && (
            <p id="error-company-name" className="text-small text-danger">
              {errors.companyName}
            </p>
          )}
        </div>

        {/* 2. Nombre del solicitante */}
        <div className="space-y-2">
          <label
            htmlFor="demo-applicant-name"
            className="block text-small font-medium text-text-primary"
          >
            Nombre del solicitante <span className="text-danger">*</span>
          </label>
          <input
            id="demo-applicant-name"
            name="applicantName"
            type="text"
            required
            autoComplete="name"
            placeholder="Nombre y apellido"
            value={applicantName}
            onChange={(e) => {
              setApplicantName(e.target.value);
              if (errors.applicantName) {
                setErrors((prev) => ({ ...prev, applicantName: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.applicantName)}
            aria-describedby={
              errors.applicantName ? "error-applicant-name" : undefined
            }
            className={`${inputBaseClass} border ${
              errors.applicantName
                ? "border-danger"
                : "border-[#D6D9DC] focus-visible:border-brand-black"
            }`}
          />
          {errors.applicantName && (
            <p id="error-applicant-name" className="text-small text-danger">
              {errors.applicantName}
            </p>
          )}
        </div>

        {/* 3. Número telefónico */}
        <div className="space-y-2">
          <label
            htmlFor="demo-phone"
            className="block text-small font-medium text-text-primary"
          >
            Número telefónico <span className="text-danger">*</span>
          </label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Ej. 81 1234 5678"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) {
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            className={`${inputBaseClass} border ${
              errors.phone
                ? "border-danger"
                : "border-[#D6D9DC] focus-visible:border-brand-black"
            }`}
          />
          {errors.phone && (
            <p id="error-phone" className="text-small text-danger">
              {errors.phone}
            </p>
          )}
        </div>

        {/* 4. Correo electrónico de la empresa */}
        <div className="space-y-2">
          <label
            htmlFor="demo-company-email"
            className="block text-small font-medium text-text-primary"
          >
            Correo electrónico de la empresa{" "}
            <span className="text-danger">*</span>
          </label>
          <input
            id="demo-company-email"
            name="companyEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="nombre@empresa.com"
            value={companyEmail}
            onChange={(e) => {
              setCompanyEmail(e.target.value);
              if (errors.companyEmail) {
                setErrors((prev) => ({ ...prev, companyEmail: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.companyEmail)}
            aria-describedby={
              errors.companyEmail ? "error-company-email" : undefined
            }
            className={`${inputBaseClass} border ${
              errors.companyEmail
                ? "border-danger"
                : "border-[#D6D9DC] focus-visible:border-brand-black"
            }`}
          />
          {errors.companyEmail && (
            <p id="error-company-email" className="text-small text-danger">
              {errors.companyEmail}
            </p>
          )}
        </div>
      </div>

      {/* 5. ¿Qué tipo de solución le interesa más? */}
      <div className="space-y-2">
        <label
          htmlFor="demo-solution-interest"
          className="block text-small font-medium text-text-primary"
        >
          ¿Qué tipo de solución te interesa más?{" "}
          <span className="text-danger">*</span>
        </label>
        <select
          id="demo-solution-interest"
          name="solutionInterest"
          required
          value={solutionInterest}
          onChange={(e) => {
            setSolutionInterest(e.target.value);
            if (errors.solutionInterest) {
              setErrors((prev) => ({ ...prev, solutionInterest: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.solutionInterest)}
          aria-describedby={
            errors.solutionInterest ? "error-solution-interest" : undefined
          }
          className={`${inputBaseClass} border ${
            errors.solutionInterest
              ? "border-danger"
              : "border-[#D6D9DC] focus-visible:border-brand-black"
          }`}
        >
          <option value="" disabled>
            Selecciona una opción...
          </option>
          {DEMO_SOLUTION_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.solutionInterest && (
          <p id="error-solution-interest" className="text-small text-danger">
            {errors.solutionInterest}
          </p>
        )}
      </div>

      {/* 6. ¿Ya cuentan con proveedor de GPS? */}
      <fieldset
        aria-describedby={
          errors.hasCurrentGpsProvider ? "error-has-gps-provider" : undefined
        }
        className="space-y-2.5"
      >
        <legend className="block text-small font-medium text-text-primary">
          ¿Ya cuentan actualmente con proveedor de GPS?{" "}
          <span className="text-danger">*</span>
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              value: "si" as const,
              title: "Sí, contamos con proveedor",
              subtitle: "Buscamos evaluar mejoras o cambio tecnológico",
            },
            {
              value: "no" as const,
              title: "No contamos con proveedor",
              subtitle: "Sería una nueva implementación para la flota",
            },
          ].map((option) => {
            const isSelected = hasCurrentGpsProvider === option.value;
            return (
              <label
                key={option.value}
                className={`flex items-start gap-3 min-h-[56px] rounded-[10px] border p-4 cursor-pointer transition-all select-none ${
                  isSelected
                    ? "border-brand-black bg-bg-muted ring-1 ring-brand-black"
                    : errors.hasCurrentGpsProvider
                    ? "border-danger bg-surface-light"
                    : "border-[#D6D9DC] bg-surface-light hover:border-brand-black/50"
                }`}
              >
                <input
                  type="radio"
                  name="hasCurrentGpsProvider"
                  value={option.value}
                  checked={isSelected}
                  onChange={() => {
                    setHasCurrentGpsProvider(option.value);
                    if (errors.hasCurrentGpsProvider) {
                      setErrors((prev) => ({
                        ...prev,
                        hasCurrentGpsProvider: undefined,
                      }));
                    }
                  }}
                  className="mt-1 h-4 w-4 accent-brand-black cursor-pointer shrink-0"
                />
                <span className="space-y-0.5">
                  <span className="block text-small font-semibold text-text-primary">
                    {option.title}
                  </span>
                  <span className="block text-[12px] text-text-secondary">
                    {option.subtitle}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        {errors.hasCurrentGpsProvider && (
          <p id="error-has-gps-provider" className="text-small text-danger">
            {errors.hasCurrentGpsProvider}
          </p>
        )}
      </fieldset>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="large"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting
            ? "Procesando solicitud..."
            : "Solicitar demostración"}
        </Button>
      </div>
    </form>
  );
}

export default DemoRequestForm;
