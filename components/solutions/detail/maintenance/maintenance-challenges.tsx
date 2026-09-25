import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    step: "01",
    title: "Servicios fuera de seguimiento",
    description:
      "Sin una agenda clara, algunas intervenciones pueden quedar fuera del control operativo.",
    tag: "Control",
  },
  {
    step: "02",
    title: "Historial fragmentado",
    description:
      "Facturas, registros y servicios pueden terminar distribuidos en distintos archivos o personas.",
    tag: "Información",
  },
  {
    step: "03",
    title: "Seguimiento reactivo",
    description:
      "Cuando no existe una referencia centralizada, resulta más difícil anticipar próximas intervenciones.",
    tag: "Planificación",
  },
  {
    step: "04",
    title: "Visibilidad limitada",
    description:
      "La operación necesita saber qué unidad recibió servicio, cuándo y qué sigue después.",
    tag: "Trazabilidad",
  },
];

export function MaintenanceChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="El mantenimiento se vuelve difícil de controlar cuando la información está dispersa."
          description="Llevar el control de múltiples unidades requiere centralizar registros, fechas y criterios para evitar omisiones y mantener claridad sobre el estado de la flota."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-bg-muted/60 p-6 sm:p-7 flex flex-col justify-between space-y-4 hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-caption font-mono text-brand-green font-bold">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-medium text-text-muted rounded bg-surface-light px-2 py-0.5 border border-border-light">
                    {item.tag}
                  </span>
                </div>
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

export default MaintenanceChallenges;
