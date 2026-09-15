import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const onboardingSteps = [
  {
    step: "01",
    title: "Analizamos",
    description:
      "Identificamos tipo de unidad, tanque y variables relevantes para el proyecto.",
  },
  {
    step: "02",
    title: "Configuramos",
    description:
      "Se preparan sensores, dispositivos, reglas y herramientas de seguimiento según la operación.",
  },
  {
    step: "03",
    title: "Validamos",
    description:
      "Se revisa la información disponible para asegurar que la configuración responda al objetivo operativo del proyecto.",
  },
  {
    step: "04",
    title: "Acompañamos",
    description:
      "El equipo DUMAX brinda capacitación, soporte y seguimiento posterior a la implementación.",
  },
];

export function FuelOnboarding() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CONFIGURACIÓN OPERATIVA"
          title="El seguimiento depende de cómo utiliza combustible cada flota."
          description="Un proceso de implementación enfocado en adaptar la tecnología a tus procesos de trabajo y al perfil de tus usuarios."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {onboardingSteps.map((item) => (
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

export default FuelOnboarding;
