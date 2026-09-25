import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationSectors = [
  {
    title: "Transporte de carga",
    description:
      "Análisis de eventos durante recorridos de media y larga distancia.",
    tag: "Larga Distancia",
  },
  {
    title: "Distribución",
    description:
      "Seguimiento de conducción durante rutas urbanas y operaciones de reparto.",
    tag: "Rutas Urbanas",
  },
  {
    title: "Transporte de personal",
    description:
      "Mayor contexto sobre eventos registrados durante rutas definidas.",
    tag: "Rutas Corporativas",
  },
  {
    title: "Flotas de servicio",
    description:
      "Información adicional para revisar comportamiento de conducción en operación diaria.",
    tag: "Operación en Campo",
  },
];

export function EcodrivingApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Útil en operaciones donde la forma de conducción necesita mayor seguimiento."
          description="Diferentes industrias aprovechan la información de eventos y recorridos para dar seguimiento al comportamiento de sus unidades según sus propios objetivos operativos."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applicationSectors.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 space-y-3 shadow-sm hover:border-brand-green/40 transition-colors"
            >
              <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider block">
                {sec.tag}
              </span>
              <h3 className="text-h4 font-bold text-text-primary">
                {sec.title}
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                {sec.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EcodrivingApplications;
