import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    title: "Falta de visibilidad",
    description: "Cuando una unidad está en operación, puede ser difícil conocer rápidamente dónde se encuentra y cuál es su estado.",
    tag: "Visibilidad",
  },
  {
    title: "Recorridos sin contexto",
    description: "Sin un historial organizado resulta más complicado revisar trayectos, paradas y desplazamientos realizados.",
    tag: "Historial",
  },
  {
    title: "Control de zonas",
    description: "La operación puede requerir seguimiento sobre entradas y salidas de ubicaciones o áreas definidas.",
    tag: "Zonas",
  },
  {
    title: "Eventos dispersos",
    description: "Sin reglas y alertas configuradas, determinados eventos pueden pasar sin suficiente contexto para su seguimiento.",
    tag: "Eventos",
  },
];

export function GpsChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="No basta con saber que una unidad está en movimiento."
          description="Para dar seguimiento a una flota también es necesario entender dónde estuvo, qué recorrido realizó, qué estado presentó y qué eventos relevantes ocurrieron durante la operación."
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

export default GpsChallenges;
