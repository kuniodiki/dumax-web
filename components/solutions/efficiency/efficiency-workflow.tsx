import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const workflowSteps = [
  {
    step: "01",
    phase: "REGISTRA",
    title: "Registra",
    description: "Los dispositivos, sistemas y usuarios generan información de la operación.",
  },
  {
    step: "02",
    phase: "ORGANIZA",
    title: "Organiza",
    description: "Los datos se concentran en herramientas de seguimiento y gestión.",
  },
  {
    step: "03",
    phase: "ANALIZA",
    title: "Analiza",
    description: "El equipo puede revisar recorridos, eventos, mantenimiento, costos y uso de activos según la solución.",
  },
  {
    step: "04",
    phase: "ACTÚA",
    title: "Actúa",
    description: "La organización utiliza la información para aplicar sus propios procesos y decisiones.",
  },
];

export function EfficiencyWorkflow() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="DEL DATO A LA OPERACIÓN"
          title="La información debe convertirse en acciones que tengan sentido para tu equipo."
          description="Un proceso estructurado para transformar registros de telemetría y actividad en decisiones operativas concretas."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between space-y-4 shadow-sm hover:border-brand-green/40 transition-all duration-200"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-display sm:text-display-lg font-mono font-black text-brand-green/30 block">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-text-muted rounded bg-surface-secondary px-2 py-0.5 border border-border-light">
                    {item.phase}
                  </span>
                </div>
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-border-light/60">
                <span className="h-1 w-6 rounded-full bg-brand-green/30 block" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencyWorkflow;
