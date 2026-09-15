import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const processSteps = [
  {
    step: "01",
    phase: "VEHÍCULO Y OPERADOR",
    title: "Vehículo y operador",
    description:
      "La unidad genera información durante el recorrido.",
  },
  {
    step: "02",
    phase: "TELEMETRÍA",
    title: "Telemetría",
    description:
      "Los dispositivos registran información disponible según la configuración.",
  },
  {
    step: "03",
    phase: "CONTEXTO",
    title: "Contexto",
    description:
      "Las herramientas permiten relacionar recorridos, estados y determinados eventos.",
  },
  {
    step: "04",
    phase: "SEGUIMIENTO",
    title: "Seguimiento",
    description:
      "El equipo del cliente utiliza la información dentro de sus propios procesos.",
  },
];

export function OperatorsHowItWorks() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <SectionHeader
          eyebrow="CÓMO FUNCIONA"
          title="Del recorrido al contexto operativo."
          description="Un flujo estructurado que conecta lo que ocurre en cabina y ruta con las herramientas de supervisión del cliente."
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
            <span>Flujo de telemetría y video compatible</span>
            <span className="text-brand-green">Contexto operativo estructurado</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default OperatorsHowItWorks;
