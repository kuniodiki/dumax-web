import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const capabilities = [
  {
    title: "Ubicación y recorridos",
    description: "Consulta la posición disponible de las unidades y revisa los recorridos registrados sobre el mapa.",
    category: "Visibilidad Principal",
    featured: true,
  },
  {
    title: "Estados de unidad",
    description: "Visualiza estados operativos disponibles según el dispositivo y la configuración de cada vehículo.",
    category: "Estado de Flota",
    featured: false,
  },
  {
    title: "Geocercas",
    description: "Define zonas relevantes en mapa para identificar entradas, salidas o permanencia en puntos de interés.",
    category: "Perímetros",
    featured: false,
  },
  {
    title: "Eventos y alertas",
    description: "Configura reglas y utiliza notificaciones para dar seguimiento a determinados eventos de la operación.",
    category: "Reglas Operativas",
    featured: false,
  },
  {
    title: "Historial operativo",
    description: "Consulta información registrada para revisar recorridos, paradas y eventos anteriores con fines de análisis.",
    category: "Trazabilidad",
    featured: false,
  },
  {
    title: "Reportes estructurados",
    description: "Organiza información de seguimiento de acuerdo con las necesidades de supervisión y gestión de la empresa.",
    category: "Gestión & Datos",
    featured: true,
  },
];

export function GpsCapabilities() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CAPACIDADES"
          title="Información útil para el seguimiento de tu flota."
          description="Herramientas y funciones orientadas a transformar los datos de ubicación en información estructurada para tu equipo de trabajo."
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
                item.featured ? "bg-surface-light ring-1 ring-border-light" : ""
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

export default GpsCapabilities;
