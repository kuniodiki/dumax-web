import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { DUMAX_CONTACT } from "@/lib/demo-request";

export const metadata: Metadata = {
  title: "Solicitar una demostración | DUMAX",
  description:
    "Agenda una demostración personalizada de las soluciones DUMAX en monitoreo GPS, seguridad de carga, control de combustible, telemetría y eficiencia de flota.",
  alternates: {
    canonical: "/solicitar-demo",
  },
  openGraph: {
    title: "Solicitar una demostración | DUMAX",
    description:
      "Conoce cómo DUMAX conecta vehículos, operadores, carga y datos para mejorar el control y la seguridad de tu operación.",
    url: "/solicitar-demo",
    type: "website",
  },
};

export default function SolicitarDemoPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-muted">
      {/* Dark Hero Header */}
      <Section className="bg-bg-dark text-text-inverse pt-14 pb-16 sm:pt-18 sm:pb-20 border-b border-border-dark">
        <Container>
          <div className="max-w-3xl space-y-4">
            <span className="text-eyebrow text-brand-green font-medium tracking-wider block">
              DEMOSTRACIÓN PERSONALIZADA
            </span>
            <h1 className="text-h1 sm:text-display font-black tracking-tight text-text-inverse">
              Solicitar una demostración.
            </h1>
            <p className="text-body-lg text-text-inverse-secondary max-w-2xl leading-relaxed">
              Cuéntanos qué tipo de solución buscas para tu flota y un especialista de DUMAX te mostrará cómo adaptarla a tu operación.
            </p>
          </div>
        </Container>
      </Section>

      {/* Main Content: Form + Official Contact Channels */}
      <Section className="py-12 sm:py-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left / Primary Column: Questionnaire */}
            <div className="lg:col-span-7 xl:col-span-8">
              <DemoRequestForm />
            </div>

            {/* Right Column: Official Direct Contact Channels */}
            <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
              <div className="rounded-2xl border border-border-dark bg-brand-black text-text-inverse p-7 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-eyebrow text-brand-green font-medium tracking-wider block">
                    CONTACTO DIRECTO
                  </span>
                  <h2 className="text-h4 font-bold text-text-inverse">
                    Atención comercial y soporte DUMAX
                  </h2>
                  <p className="text-small text-text-inverse-secondary leading-relaxed">
                    También puedes comunicarte directamente con nuestro equipo por teléfono, WhatsApp o correo electrónico.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-border-dark">
                  {/* WhatsApp */}
                  <a
                    href={DUMAX_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-xl border border-border-dark bg-surface-dark p-4 hover:border-brand-green/50 transition-colors"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-brand-green block">
                        WhatsApp
                      </span>
                      <span className="text-body font-bold text-text-inverse block">
                        {DUMAX_CONTACT.whatsappDisplay}
                      </span>
                      <span className="text-[12px] text-text-inverse-secondary block">
                        Iniciar conversación directa
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-brand-green group-hover:translate-x-0.5 transition-transform mt-1"
                    >
                      →
                    </span>
                  </a>

                  {/* Phone Calls */}
                  <a
                    href={DUMAX_CONTACT.phoneHref}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-border-dark bg-surface-dark p-4 hover:border-brand-green/50 transition-colors"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-brand-green block">
                        Llamadas
                      </span>
                      <span className="text-body font-bold text-text-inverse block">
                        {DUMAX_CONTACT.phoneDisplay}
                      </span>
                      <span className="text-[12px] text-text-inverse-secondary block">
                        Atención telefónica directa
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-brand-green group-hover:translate-x-0.5 transition-transform mt-1"
                    >
                      →
                    </span>
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${DUMAX_CONTACT.email}`}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-border-dark bg-surface-dark p-4 hover:border-brand-green/50 transition-colors"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-brand-green block">
                        Correo electrónico
                      </span>
                      <span className="text-body font-bold text-text-inverse block break-all">
                        {DUMAX_CONTACT.email}
                      </span>
                      <span className="text-[12px] text-text-inverse-secondary block">
                        Consultas comerciales y soporte
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-brand-green group-hover:translate-x-0.5 transition-transform mt-1"
                    >
                      →
                    </span>
                  </a>
                </div>
              </div>

              {/* Existing Customers Quick Card */}
              <div className="rounded-2xl border border-border-light bg-surface-light p-6 space-y-3">
                <h3 className="text-body font-bold text-text-primary">
                  ¿Ya eres cliente DUMAX?
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Ingresa directamente a tu plataforma asignada (DUMAX Premium, DUMAX Pro o DUMAX Lite).
                </p>
                <Link
                  href="/acceso-plataformas"
                  className="inline-flex items-center gap-1.5 text-small font-bold text-text-primary hover:text-brand-black underline"
                >
                  <span>Ir al selector de plataformas</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </div>
  );
}
