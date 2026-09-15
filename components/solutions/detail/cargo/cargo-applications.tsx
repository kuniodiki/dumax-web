import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationSectors = [
  {
    title: "Cajas secas y remolques",
    description:
      "Seguimiento de ubicación, recorrido y permanencias de activos de transporte.",
    tag: "Transporte de Carga",
  },
  {
    title: "Carga de alto valor",
    description:
      "Mayor visibilidad sobre movimientos y eventos relevantes durante la operación.",
    tag: "Seguimiento de Activos",
  },
  {
    title: "Maquinaria y activos móviles",
    description:
      "Seguimiento de equipos que pueden operar o permanecer fuera de patios principales.",
    tag: "Equipos en Campo",
  },
  {
    title: "Distribución",
    description:
      "Consulta de movimientos, zonas y eventos asociados al flujo de reparto.",
    tag: "Última Milla",
  },
];

export function CargoApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Seguimiento adaptable a distintos tipos de carga y activo."
          description="La visibilidad sobre activos se ajusta a las dinámicas de traslado, permanencia y operación de cada sector."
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

export default CargoApplications;
