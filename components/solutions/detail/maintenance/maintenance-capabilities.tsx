import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const capabilities = [
  {
    title: "Servicios programados",
    description:
      "Registra y consulta intervenciones previstas según los criterios definidos para cada unidad.",
    category: "Programación",
    featured: true,
  },
  {
    title: "Historial",
    description:
      "Mantén referencia de servicios y registros anteriores.",
    category: "Trazabilidad",
    featured: false,
  },
  {
    title: "Kilometraje",
    description:
      "Relaciona información de uso de la unidad con el seguimiento de mantenimiento cuando esté disponible.",
    category: "Variables de uso",
    featured: false,
  },
  {
    title: "Recordatorios",
    description:
      "Da seguimiento a próximas intervenciones mediante herramientas compatibles.",
    category: "Avisos operativos",
    featured: true,
  },
  {
    title: "Unidades",
    description:
      "Organiza mantenimiento por vehículo o activo.",
    category: "Organización",
    featured: false,
  },
  {
    title: "Registros",
    description:
      "Conserva información operativa asociada a los servicios realizados.",
    category: "Documentación",
    featured: false,
  },
];

export function MaintenanceCapabilities() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CAPACIDADES"
          title="Centraliza información clave para dar seguimiento al mantenimiento."
          description="Estructura la información de taller, servicios y activos para apoyar la toma de decisiones del equipo de flota."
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

export default MaintenanceCapabilities;
