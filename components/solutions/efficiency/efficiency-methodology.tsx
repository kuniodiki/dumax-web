import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const methodologySteps = [
  {
    step: "01",
    title: "Entendemos",
    description:
      "Identificamos procesos, unidades, recorridos y variables relevantes para la operación.",
  },
  {
    step: "02",
    title: "Configuramos",
    description:
      "Definimos herramientas, reglas, módulos y reportes según el proyecto y tipo de flota.",
  },
  {
    step: "03",
    title: "Capacitamos",
    description:
      "Los usuarios reciben orientación práctica sobre las funciones y herramientas disponibles.",
  },
  {
    step: "04",
    title: "Acompañamos",
    description:
      "El equipo DUMAX brinda soporte y seguimiento posterior a la implementación.",
  },
];

export function EfficiencyMethodology() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CONFIGURACIÓN OPERATIVA"
          title="La eficiencia depende de cómo trabaja realmente tu flota."
          description="Un proceso de implementación enfocado en adaptar la tecnología a tus procesos de trabajo y al perfil de tus usuarios."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {methodologySteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 space-y-4 shadow-sm"
            >
              <span className="text-display sm:text-display-lg font-mono font-black text-brand-green/30 block">
                {item.step}
              </span>
              <div className="space-y-2">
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

export default EfficiencyMethodology;
