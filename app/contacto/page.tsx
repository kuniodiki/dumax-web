import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { DUMAX_CONTACT } from "@/lib/demo-request";

export const metadata: Metadata = {
  title: "Contacto | DUMAX",
  description:
    "Comunícate con el equipo de DUMAX por teléfono, WhatsApp o correo electrónico para recibir asesoría técnica y comercial para tu flota.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto | DUMAX",
    description:
      "Canales oficiales de atención comercial y soporte DUMAX: llamadas, WhatsApp y correo electrónico.",
    url: "/contacto",
    type: "website",
  },
};

export default function ContactoPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-muted">
      {/* Dark Hero */}
      <Section className="bg-bg-dark text-text-inverse pt-14 pb-16 sm:pt-18 sm:pb-20 border-b border-border-dark">
        <Container>
          <div className="max-w-3xl space-y-4">
            <span className="text-eyebrow text-brand-green font-medium tracking-wider block">
              CONTACTO DUMAX
            </span>
            <h1 className="text-h1 sm:text-display font-black tracking-tight text-text-inverse">
              Habla con un especialista.
            </h1>
            <p className="text-body-lg text-text-inverse-secondary max-w-2xl leading-relaxed">
              Comunícate directamente con nuestro equipo comercial y de soporte o agenda una demostración enfocada en las necesidades de tu operación.
            </p>
          </div>
        </Container>
      </Section>

      {/* Contact Channels Grid */}
      <Section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a
              href={DUMAX_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border-light bg-surface-light p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-brand-black/50 transition-all shadow-sm"
            >
              <div className="space-y-3">
                <span className="text-eyebrow text-text-muted font-semibold block">
                  WHATSAPP DIRECTO
                </span>
                <h2 className="text-h3 font-bold text-text-primary">
                  {DUMAX_CONTACT.whatsappDisplay}
                </h2>
                <p className="text-small text-text-secondary leading-relaxed">
                  Escríbenos por WhatsApp para recibir atención ágil de un asesor comercial o seguimiento sobre soluciones DUMAX.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-small font-bold text-text-primary group-hover:translate-x-0.5 transition-transform">
                <span>Enviar mensaje por WhatsApp</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>

            {/* Phone Calls */}
            <a
              href={DUMAX_CONTACT.phoneHref}
              className="group rounded-2xl border border-border-light bg-surface-light p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-brand-black/50 transition-all shadow-sm"
            >
              <div className="space-y-3">
                <span className="text-eyebrow text-text-muted font-semibold block">
                  LLAMADAS TELEFÓNICAS
                </span>
                <h2 className="text-h3 font-bold text-text-primary">
                  {DUMAX_CONTACT.phoneDisplay}
                </h2>
                <p className="text-small text-text-secondary leading-relaxed">
                  Llámanos directamente para conversar sobre requerimientos operativos, proyectos de telemetría o soporte.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-small font-bold text-text-primary group-hover:translate-x-0.5 transition-transform">
                <span>Llamar ahora</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${DUMAX_CONTACT.email}`}
              className="group rounded-2xl border border-border-light bg-surface-light p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-brand-black/50 transition-all shadow-sm"
            >
              <div className="space-y-3">
                <span className="text-eyebrow text-text-muted font-semibold block">
                  CORREO ELECTRÓNICO
                </span>
                <h2 className="text-h4 sm:text-h3 font-bold text-text-primary break-all">
                  {DUMAX_CONTACT.email}
                </h2>
                <p className="text-small text-text-secondary leading-relaxed">
                  Envíanos tus requerimientos técnicos, dudas operativas o solicitudes de información empresarial por correo.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-small font-bold text-text-primary group-hover:translate-x-0.5 transition-transform">
                <span>Escribir correo</span>
                <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>

          {/* Demo Banner */}
          <div className="mt-10 rounded-2xl border border-border-dark bg-brand-black text-text-inverse p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-eyebrow text-brand-green font-medium block">
                EVALÚA DUMAX EN TU OPERACIÓN
              </span>
              <h2 className="text-h3 font-bold text-text-inverse">
                ¿Deseas agendar una demostración personalizada?
              </h2>
              <p className="text-small sm:text-body text-text-inverse-secondary">
                Completa nuestro breve cuestionario operativo para que preparemos una sesión enfocada en tu flota.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/solicitar-demo">
                <Button variant="primary" size="large" className="w-full sm:w-auto">
                  Solicitar demostración
                </Button>
              </Link>
              <Link href="/acceso-plataformas">
                <Button variant="dark" size="large" className="w-full sm:w-auto">
                  Entrar a plataforma
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
