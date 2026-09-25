import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const capabilities = [
  {
    title: "Eventos de conducción",
    description:
      "Consulta eventos disponibles relacionados con aceleraciones, frenados y giros según la configuración.",
    category: "Telemetría",
    featured: true,
  },
  {
    title: "Contexto de recorrido",
    description:
      "Relaciona determinados eventos con ubicación, trayecto y momento registrado.",
    category: "Recorridos",
    featured: false,
  },
  {
    title: "Historial",
    description:
      "Consulta eventos anteriores para analizar comportamiento a lo largo del tiempo.",
    category: "Trazabilidad",
    featured: false,
  },
  {
    title: "Comparación",
    description:
      "Compara información disponible entre recorridos, unidades u operadores.",
    category: "Análisis",
    featured: true,
  },
  {
    title: "Información por conductor",
    description:
      "Relaciona eventos con conductores cuando existe identificación configurada.",
    category: "Identificación",
    featured: false,
  },
  {
    title: "Reportes",
    description:
      "Organiza información de conducción para facilitar su revisión.",
    category: "Gestión",
    featured: false,
  },
];

export function EcodrivingCapabilities() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CAPACIDADES"
          title="Convierte eventos de conducción en información para el análisis operativo."
          description="Estructura los datos de telemetría y recorridos para apoyar los procesos de revisión y seguimiento de tu operación."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between space-y-4 transition-all duration-200 ${
                item.featured
                  ? "border-brand-green/40 bg-surface-light shadow-sm"
                  : "border-border-light bg-surface-light/80 hover:border-brand-green/30 hover:bg-surface-light"
              }`}
            >
              <div className="space-y-3">
                <span className="text-caption font-mono text-brand-green font-bold uppercase tracking-wider block">
                  {item.category}
                </span>
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EcodrivingCapabilities;
