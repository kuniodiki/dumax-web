import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    title: "Uso poco visible",
    description:
      "Puede ser difícil entender qué unidades están siendo utilizadas, cuánto tiempo operan y dónde existen periodos de inactividad.",
    tag: "Utilización",
  },
  {
    title: "Costos dispersos",
    description:
      "Cuando gastos, recorridos y mantenimiento están separados, resulta más complicado analizar el comportamiento de la operación.",
    tag: "Costos",
  },
  {
    title: "Mantenimiento reactivo",
    description:
      "Sin seguimiento organizado de kilometraje, horas o servicios, es más difícil anticipar necesidades de mantenimiento.",
    tag: "Mantenimiento",
  },
  {
    title: "Procesos manuales",
    description:
      "Rutas, entregas, formularios e inspecciones pueden generar información difícil de consolidar cuando se administran por separado.",
    tag: "Procesos",
  },
];

export function EfficiencyChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="La eficiencia empieza por entender dónde se está utilizando tiempo, combustible y capacidad operativa."
          description="Cuando la información de conducción, recorridos, mantenimiento y costos está dispersa, resulta más difícil identificar patrones y tomar decisiones con contexto."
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

export default EfficiencyChallenges;
