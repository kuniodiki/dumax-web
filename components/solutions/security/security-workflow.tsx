import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const workflowSteps = [
  {
    step: "01",
    title: "Detecta",
    description: "Los dispositivos y sensores generan información sobre la operación.",
  },
  {
    step: "02",
    title: "Identifica",
    description: "Las plataformas permiten consultar estados, eventos y reglas configuradas.",
  },
  {
    step: "03",
    title: "Notifica",
    description: "Los eventos relevantes pueden utilizarse para informar al personal correspondiente según la configuración.",
  },
  {
    step: "04",
    title: "Da seguimiento",
    description: "El equipo operativo utiliza la información disponible para aplicar sus propios protocolos y decisiones.",
  },
];

export function SecurityWorkflow() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="DE LA ALERTA A LA ACCIÓN"
          title="Configura la información alrededor de tu protocolo operativo."
          description="La tecnología telemática aporta valor cuando se alinea con los tiempos, responsables y procedimientos de respuesta de tu empresa."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((item) => (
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

export default SecurityWorkflow;
