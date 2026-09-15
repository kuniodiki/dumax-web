import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const capabilities = [
  {
    title: "Ubicación y recorridos",
    description:
      "Consulta la posición disponible del activo y revisa los recorridos registrados.",
    category: "Visibilidad Principal",
    featured: true,
  },
  {
    title: "Geocercas",
    description:
      "Define zonas relevantes para identificar entradas o salidas.",
    category: "Perímetros",
    featured: false,
  },
  {
    title: "Eventos de movimiento",
    description:
      "Utiliza reglas configuradas para dar seguimiento a movimientos relevantes.",
    category: "Reglas Operativas",
    featured: false,
  },
  {
    title: "Sensores compatibles",
    description:
      "Integra sensores cuando la operación requiere información adicional sobre el estado del activo.",
    category: "Telemetría Adicional",
    featured: false,
  },
  {
    title: "Eventos de apertura",
    description:
      "Da seguimiento a aperturas cuando la configuración y el hardware del proyecto lo permiten.",
    category: "Puntos de Control",
    featured: false,
  },
  {
    title: "Historial operativo",
    description:
      "Consulta información registrada para revisar recorridos, permanencias y eventos anteriores.",
    category: "Trazabilidad",
    featured: true,
  },
];

export function CargoCapabilities() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CAPACIDADES"
          title="Seguimiento y contexto para activos en movimiento."
          description="Herramientas y funciones orientadas a transformar los datos de ubicación y eventos en información estructurada para tu equipo de trabajo."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Bento Grid Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className={`rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm ${
                item.featured ? "ring-1 ring-border-light" : ""
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-caption font-mono text-brand-green font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light/60">
                <span className="h-1 w-6 rounded-full bg-brand-green/40 block" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default CargoCapabilities;
