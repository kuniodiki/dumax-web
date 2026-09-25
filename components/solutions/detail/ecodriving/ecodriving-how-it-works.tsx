import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const processSteps = [
  {
    step: "01",
    phase: "VEHÍCULO",
    title: "Vehículo",
    description:
      "El dispositivo registra información disponible durante el recorrido.",
  },
  {
    step: "02",
    phase: "TELEMETRÍA",
    title: "Telemetría",
    description:
      "Los eventos configurados se comunican con las herramientas de seguimiento.",
  },
  {
    step: "03",
    phase: "ANÁLISIS",
    title: "Análisis",
    description:
      "La información se organiza para revisar recorridos, eventos e historial.",
  },
  {
    step: "04",
    phase: "OPERACIÓN",
    title: "Operación",
    description:
      "El equipo utiliza los datos para aplicar sus propios procesos de seguimiento y mejora.",
  },
];

export function EcodrivingHowItWorks() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <SectionHeader
          eyebrow="CÓMO FUNCIONA"
          title="De la conducción al análisis operativo."
          description="Un flujo estructurado que conecta lo que ocurre en cabina y ruta con las herramientas de análisis de tu equipo."
          alignment="left"
          theme="dark"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-xl border border-border-dark bg-surface-dark-secondary p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-caption font-mono text-brand-green font-bold">
                      {item.step} · {item.phase}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-brand-green/60" />
                  </div>

                  <h3 className="text-h4 font-bold text-text-inverse">
                    {item.title}
                  </h3>

                  <p className="text-small text-text-inverse-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-border-dark/60 text-[11px] font-mono text-text-muted">
                  Fase {idx + 1} del proceso
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border-dark/80 flex flex-col sm:flex-row items-start sm:items-center justify-between text-caption text-text-inverse-secondary gap-3">
            <span>Flujo de seguimiento operativo en proyectos compatibles</span>
            <span className="text-brand-green font-mono">Telemetría y análisis DUMAX</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default EcodrivingHowItWorks;
