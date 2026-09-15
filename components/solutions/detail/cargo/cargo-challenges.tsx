import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    title: "Falta de visibilidad del activo",
    description:
      "Puede ser difícil conocer la ubicación o estado de una caja, remolque o activo cuando no está asociado directamente a una unidad tractora.",
    tag: "Visibilidad",
  },
  {
    title: "Movimientos no previstos",
    description:
      "Cambios de ubicación o desplazamientos fuera de la operación esperada pueden requerir seguimiento adicional.",
    tag: "Movimientos",
  },
  {
    title: "Eventos de apertura",
    description:
      "Determinadas operaciones necesitan saber cuándo ocurre una apertura o cambio de estado en un punto relevante.",
    tag: "Aperturas",
  },
  {
    title: "Historial disperso",
    description:
      "Sin registros organizados resulta más difícil revisar recorridos, permanencias y eventos anteriores.",
    tag: "Historial",
  },
];

export function CargoChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="La carga puede separarse del vehículo, cambiar de ruta o quedar fuera de contexto."
          description="Cuando cajas, remolques o activos operan de forma independiente, el seguimiento requiere información adicional para entender dónde están, cómo se movieron y qué eventos ocurrieron."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-bg-muted/60 p-6 sm:p-7 flex flex-col justify-between space-y-4 hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-caption font-mono text-brand-green font-bold">
                    0{idx + 1}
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

export default CargoChallenges;
