import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const capabilities = [
  {
    title: "Eventos de conducción",
    description:
      "Consulta eventos disponibles generados por la telemetría y la configuración del proyecto.",
    category: "Telemetría",
    featured: true,
  },
  {
    title: "Ubicación y recorridos",
    description:
      "Relaciona los eventos con el recorrido y la posición registrada de la unidad.",
    category: "Visibilidad",
    featured: false,
  },
  {
    title: "Tecnologías de video compatibles",
    description:
      "Integra soluciones de video cuando el proyecto requiere mayor contexto visual.",
    category: "Contexto Visual",
    featured: false,
  },
  {
    title: "Evidencia operativa",
    description:
      "Consulta registros disponibles cuando el hardware y la configuración permiten generar evidencia asociada al evento.",
    category: "Registros",
    featured: true,
  },
  {
    title: "Botón de emergencia",
    description:
      "Puede integrarse como parte de la solución cuando la configuración del proyecto lo contempla.",
    category: "Configuración adicional",
    featured: false,
  },
  {
    title: "Historial",
    description:
      "Revisa información anterior para dar seguimiento a eventos y recorridos.",
    category: "Trazabilidad",
    featured: false,
  },
];

export function OperatorsCapabilities() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CAPACIDADES"
          title="Más contexto para el seguimiento de la operación."
          description="Herramientas y funciones orientadas a estructurar la información de telemetría y video compatible para tus procesos de supervisión."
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

export default OperatorsCapabilities;
