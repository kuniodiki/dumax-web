import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const pillars = [
  {
    number: "01",
    title: "Seguridad",
    text: "Protege vehículos, carga, operadores y combustible con monitoreo, alertas y herramientas de reacción.",
    href: "/soluciones/seguridad",
    cta: "Conocer seguridad",
  },
  {
    number: "02",
    title: "Eficiencia",
    text: "Reduce tiempos muertos, kilómetros improductivos y costos mediante información operativa y telemetría.",
    href: "/soluciones/eficiencia",
    cta: "Optimizar operación",
  },
  {
    number: "03",
    title: "Cumplimiento",
    text: "Genera evidencia, trazabilidad, inspecciones y registros que facilitan procesos operativos auditables.",
    href: "/soluciones/cumplimiento",
    cta: "Conocer cumplimiento",
  },
  {
    number: "04",
    title: "Tecnología",
    text: "Conecta DUMAX con ERP, CRM, TMS y sistemas internos mediante APIs, web services y desarrollos personalizados.",
    href: "/soluciones/tecnologia",
    cta: "Integrar DUMAX",
  },
];

export function HomeSolutions() {
  return (
    <Section className="border-b border-border-light bg-bg-muted">
      <Container>
        <SectionHeader
          eyebrow="ECOSISTEMA DUMAX"
          title="Mucho más que rastreo GPS"
          description="Tecnología diseñada para proteger activos, mejorar la eficiencia operativa, generar trazabilidad y conectar la información de tu flotilla con el resto de tu empresa."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between rounded-xl border border-border-light bg-surface-light p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-green/50 hover:shadow-md"
            >
              <div className="space-y-4">
                <span className="text-eyebrow font-bold text-text-muted">
                  {pillar.number}
                </span>
                <h3 className="text-h3 font-bold text-text-primary">
                  {pillar.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {pillar.text}
                </p>
              </div>

              <div className="pt-6 border-t border-border-light mt-6">
                <Link
                  href={pillar.href}
                  className="text-small font-medium text-text-primary hover:text-brand-green transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none"
                >
                  <span>{pillar.cta}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default HomeSolutions;
