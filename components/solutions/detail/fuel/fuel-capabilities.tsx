import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const capabilities = [
  {
    title: "Seguimiento de nivel",
    description:
      "Consulta la información disponible del nivel de combustible según el sensor y la configuración del proyecto.",
    category: "Nivel",
    featured: true,
  },
  {
    title: "Cargas",
    description:
      "Identifica registros asociados a incrementos de nivel para apoyar el seguimiento de cargas.",
    category: "Cargas",
    featured: false,
  },
  {
    title: "Descargas",
    description:
      "Da seguimiento a disminuciones relevantes cuando la configuración permite identificarlas.",
    category: "Descargas",
    featured: false,
  },
  {
    title: "Variaciones",
    description:
      "Relaciona cambios de nivel con ubicación, recorridos y otros eventos disponibles.",
    category: "Eventos en Ruta",
    featured: false,
  },
  {
    title: "Historial",
    description:
      "Consulta información registrada para revisar el comportamiento del combustible a lo largo del tiempo.",
    category: "Trazabilidad",
    featured: true,
  },
  {
    title: "Reportes",
    description:
      "Organiza información de seguimiento para facilitar su análisis operativo.",
    category: "Gestión",
    featured: false,
  },
];

export function FuelCapabilities() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CAPACIDADES"
          title="Información para entender mejor el comportamiento del combustible."
          description="Herramientas y funciones orientadas a estructurar la información del insumo para su análisis operativo y seguimiento."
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

export default FuelCapabilities;
