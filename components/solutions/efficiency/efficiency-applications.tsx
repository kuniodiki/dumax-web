import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applications = [
  {
    title: "Operaciones de reparto",
    description:
      "Seguimiento de rutas, entregas, paradas y recorridos para dar mayor estructura al despacho.",
    tag: "Distribución",
  },
  {
    title: "Flotas con mantenimiento intensivo",
    description:
      "Organización de servicios, historial y control de kilometraje u horas de motor por unidad.",
    tag: "Mantenimiento",
  },
  {
    title: "Transporte de personal",
    description:
      "Seguimiento de rutas, horarios, paradas y unidades en recorridos de transporte corporativo.",
    tag: "Rutas Corporativas",
  },
  {
    title: "Operaciones con alto uso de activos",
    description:
      "Mayor contexto sobre movimiento, ralentí, utilización y costos registrados de los vehículos.",
    tag: "Utilización de Flota",
  },
];

export function EfficiencyApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Una misma flota puede tener distintos puntos de mejora."
          description="Las herramientas de eficiencia se adaptan a las prioridades y dinámicas de trabajo de cada tipo de operación."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-bg-muted/50 p-6 sm:p-7 space-y-3 hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200"
            >
              <span className="text-[11px] font-mono text-text-muted uppercase tracking-wider block">
                {item.tag}
              </span>
              <h3 className="text-h4 font-bold text-text-primary">
                {item.title}
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencyApplications;
