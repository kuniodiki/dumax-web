import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationSectors = [
  {
    title: "Transporte de carga",
    description:
      "Seguimiento de eventos asociados a recorridos de larga distancia y operación en carretera.",
    tag: "Larga Distancia",
  },
  {
    title: "Distribución",
    description:
      "Mayor contexto sobre eventos durante rutas urbanas, paradas y desplazamientos.",
    tag: "Ruta Urbana",
  },
  {
    title: "Transporte de personal",
    description:
      "Seguimiento de recorridos y situaciones relevantes dentro de rutas definidas.",
    tag: "Rutas Corporativas",
  },
  {
    title: "Flotas de servicio",
    description:
      "Información adicional para revisar eventos ocurridos durante la operación en campo.",
    tag: "Operación en Campo",
  },
];

export function OperatorsApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Útil en operaciones donde el comportamiento en ruta necesita mayor contexto."
          description="El seguimiento de eventos se adapta a las condiciones y dinámicas de trabajo de cada sector y tipo de flota."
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

export default OperatorsApplications;
