import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const onboardingSteps = [
  {
    step: "01",
    title: "Definimos",
    description:
      "Identificamos qué activos, zonas, movimientos y eventos son relevantes para la operación.",
  },
  {
    step: "02",
    title: "Configuramos",
    description:
      "Se preparan dispositivos, reglas, geocercas y sensores compatibles según el proyecto.",
  },
  {
    step: "03",
    title: "Capacitamos",
    description:
      "Los usuarios reciben orientación para consultar información y eventos disponibles.",
  },
  {
    step: "04",
    title: "Acompañamos",
    description:
      "El equipo DUMAX brinda soporte y seguimiento posterior a la implementación.",
  },
];

export function CargoOnboarding() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CONFIGURACIÓN OPERATIVA"
          title="El seguimiento debe adaptarse al tipo de activo y al protocolo de la empresa."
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

export default CargoOnboarding;
