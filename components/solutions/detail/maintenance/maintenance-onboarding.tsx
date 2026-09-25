import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const onboardingSteps = [
  {
    step: "01",
    title: "Identificamos",
    description:
      "Definimos unidades, criterios y tipos de servicio relevantes.",
  },
  {
    step: "02",
    title: "Configuramos",
    description:
      "Se preparan reglas, referencias y herramientas disponibles.",
  },
  {
    step: "03",
    title: "Organizamos",
    description:
      "Se estructura el seguimiento de servicios e historial.",
  },
  {
    step: "04",
    title: "Acompañamos",
    description:
      "DUMAX brinda capacitación y soporte durante la operación.",
  },
];

export function MaintenanceOnboarding() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="IMPLEMENTACIÓN"
          title="El proceso se adapta a la forma en que tu empresa administra sus unidades."
          description="Una metodología clara para ordenar los programas de servicio e historial de acuerdo con tus procesos internos."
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

export default MaintenanceOnboarding;
