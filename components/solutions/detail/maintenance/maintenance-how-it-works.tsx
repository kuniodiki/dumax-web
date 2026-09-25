import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const processSteps = [
  {
    step: "01",
    phase: "UNIDAD",
    title: "Unidad",
    description:
      "La plataforma recibe o registra información relevante del activo.",
  },
  {
    step: "02",
    phase: "CRITERIOS",
    title: "Criterios",
    description:
      "Se definen kilometraje, fechas u otras referencias disponibles para el seguimiento.",
  },
  {
    step: "03",
    phase: "SERVICIO",
    title: "Servicio",
    description:
      "El equipo registra o programa las intervenciones correspondientes.",
  },
  {
    step: "04",
    phase: "HISTORIAL",
    title: "Historial",
    description:
      "La información queda disponible para consulta y seguimiento operativo.",
  },
];

export function MaintenanceHowItWorks() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <SectionHeader
          eyebrow="CÓMO FUNCIONA"
          title="De la operación diaria al seguimiento del mantenimiento."
          description="Un proceso estructurado para llevar el control preventivo y el registro de intervenciones de tu flota."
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
                  Fase {idx + 1} del seguimiento
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border-dark/80 flex flex-col sm:flex-row items-start sm:items-center justify-between text-caption text-text-inverse-secondary gap-3">
            <span>Flujo de control operativo de mantenimiento</span>
            <span className="text-brand-green font-mono">Gestión de flota DUMAX</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default MaintenanceHowItWorks;
