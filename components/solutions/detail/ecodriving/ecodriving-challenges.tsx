import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    step: "01",
    title: "Eventos aislados",
    description:
      "Frenados, aceleraciones o giros pueden perder contexto cuando se revisan de forma separada.",
    tag: "Contexto",
  },
  {
    step: "02",
    title: "Comparación limitada",
    description:
      "Sin información estructurada resulta más difícil comparar comportamientos entre recorridos, unidades u operadores.",
    tag: "Comparación",
  },
  {
    step: "03",
    title: "Historial disperso",
    description:
      "Los eventos anteriores necesitan contexto para identificar patrones a lo largo del tiempo.",
    tag: "Trazabilidad",
  },
  {
    step: "04",
    title: "Decisiones sin datos",
    description:
      "Sin telemetría suficiente, las decisiones pueden depender más de percepción que de información registrada.",
    tag: "Telemetría",
  },
];

export function EcodrivingChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="La forma de conducir también forma parte del desempeño de una flota."
          description="Sin información organizada sobre eventos de conducción, resulta más difícil identificar patrones, comparar recorridos y entender cómo se comportan distintas unidades u operadores."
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

export default EcodrivingChallenges;
