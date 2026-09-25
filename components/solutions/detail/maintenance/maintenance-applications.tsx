import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationSectors = [
  {
    title: "Transporte de carga",
    description:
      "Seguimiento de servicios en tractocamiones, remolques y unidades operativas.",
    tag: "Carga y Transporte",
  },
  {
    title: "Distribución",
    description:
      "Organización de intervenciones en flotas con alto uso diario.",
    tag: "Rutas Urbanas",
  },
  {
    title: "Transporte de personal",
    description:
      "Control de historial y próximas atenciones en unidades de ruta.",
    tag: "Rutas Corporativas",
  },
  {
    title: "Flotas de servicio",
    description:
      "Seguimiento de mantenimiento en vehículos asignados a operación técnica o comercial.",
    tag: "Operación en Campo",
  },
];

export function MaintenanceApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES"
          title="Útil para flotas que necesitan mayor orden sobre sus servicios."
          description="Adapta el seguimiento de intervenciones preventivas a los ciclos y exigencias de trabajo de cada sector."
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

export default MaintenanceApplications;
