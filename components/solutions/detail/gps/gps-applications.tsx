import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationSectors = [
  {
    title: "Transporte de carga",
    description: "Seguimiento de unidades durante recorridos y rutas de transporte.",
    tag: "Larga Distancia",
  },
  {
    title: "Distribución y reparto",
    description: "Consulta de recorridos, zonas y paradas durante operaciones de reparto.",
    tag: "Última Milla",
  },
  {
    title: "Flotas de servicio",
    description: "Visibilidad sobre desplazamientos y actividad de vehículos en campo.",
    tag: "Servicios Técnicos",
  },
  {
    title: "Transporte de personal",
    description: "Seguimiento de unidades dentro de rutas y zonas definidas.",
    tag: "Rutas Corporativas",
  },
];

export function GpsApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Monitoreo adaptable a distintos tipos de operación."
          description="La visibilidad vehicular se ajusta a las dinámicas de trabajo de cada sector y tipo de flota."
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

export default GpsApplications;
