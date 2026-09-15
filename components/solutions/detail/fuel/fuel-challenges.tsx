import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    title: "Variaciones sin contexto",
    description:
      "Cambios de nivel pueden requerir información adicional para entender cuándo y dónde ocurrieron.",
    tag: "Variaciones",
  },
  {
    title: "Cargas difíciles de revisar",
    description:
      "Sin registros organizados resulta más complicado comparar cargas realizadas con el comportamiento posterior de la unidad.",
    tag: "Cargas",
  },
  {
    title: "Consumo operativo",
    description:
      "La operación puede requerir mayor visibilidad sobre cómo evoluciona el combustible durante distintos recorridos o periodos.",
    tag: "Consumo",
  },
  {
    title: "Información dispersa",
    description:
      "Cuando los datos se encuentran separados resulta más difícil revisar históricos y generar seguimiento.",
    tag: "Historial",
  },
];

export function FuelChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="Sin información suficiente, el combustible puede convertirse en un costo difícil de explicar."
          description="El seguimiento manual o disperso dificulta entender cómo cambia el nivel de combustible durante la operación y relacionarlo con cargas, recorridos y eventos relevantes."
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

export default FuelChallenges;
