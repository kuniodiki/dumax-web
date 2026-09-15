import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationSectors = [
  {
    title: "Transporte de carga",
    description:
      "Seguimiento de combustible en unidades que realizan recorridos de media y larga distancia.",
    tag: "Larga Distancia",
  },
  {
    title: "Distribución",
    description:
      "Mayor contexto sobre variaciones de nivel durante rutas urbanas y operaciones de reparto.",
    tag: "Distribución",
  },
  {
    title: "Maquinaria",
    description:
      "Seguimiento de combustible en activos que operan por periodos prolongados en campo.",
    tag: "Equipos en Campo",
  },
  {
    title: "Flotas de servicio",
    description:
      "Información adicional para revisar comportamiento de combustible en vehículos de operación diaria.",
    tag: "Flotas de Servicio",
  },
];

export function FuelApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Seguimiento adaptable a operaciones donde el combustible es una variable relevante."
          description="La solución se adapta a las condiciones y dinámicas de trabajo de distintos tipos de flota y equipo."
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

export default FuelApplications;
