import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const processSteps = [
  {
    step: "01",
    phase: "DISPOSITIVO",
    title: "Captura de Información",
    description: "El equipo telemático instalado en el vehículo captura la información disponible de la unidad.",
  },
  {
    step: "02",
    phase: "TELEMETRÍA",
    title: "Comunicación de Datos",
    description: "La información del dispositivo se comunica con la plataforma para su disponibilización.",
  },
  {
    step: "03",
    phase: "PLATAFORMA",
    title: "Organización y Reglas",
    description: "Los datos se organizan para consulta en mapas, aplicación de geocercas y reglas de seguimiento.",
  },
  {
    step: "04",
    phase: "OPERACIÓN",
    title: "Aplicación y Decisiones",
    description: "El usuario utiliza la información disponible para aplicar sus propios procesos y decisiones operativas.",
  },
];

export function GpsHowItWorks() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <SectionHeader
          eyebrow="CÓMO FUNCIONA"
          title="Del vehículo a la información operativa."
          description="Un flujo estructurado que conecta lo que ocurre en ruta con el equipo responsable de supervisar la flota."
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
                    {idx < processSteps.length - 1 && (
                      <span className="hidden lg:inline text-text-muted font-mono text-small">
                        →
                      </span>
                    )}
                  </div>
                  <h4 className="text-small font-bold text-text-inverse">
                    {item.title}
                  </h4>
                  <p className="text-caption text-text-inverse-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="h-1 w-5 rounded-full bg-brand-green/40 block" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border-dark/60 flex flex-col sm:flex-row items-center justify-between text-caption text-text-inverse-secondary gap-2">
            <span>Flujo de integración telemática</span>
            <span className="text-brand-green">Consulta centralizada</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default GpsHowItWorks;
