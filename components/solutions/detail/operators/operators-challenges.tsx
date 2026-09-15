import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const challenges = [
  {
    title: "Eventos sin contexto",
    description:
      "Un frenado, aceleración o cambio de comportamiento puede requerir más información para su revisión.",
    tag: "Conducción",
  },
  {
    title: "Seguimiento de recorridos",
    description:
      "Es útil relacionar determinados eventos con la ruta, ubicación y momento en que ocurrieron.",
    tag: "Trayectoria",
  },
  {
    title: "Evidencia dispersa",
    description:
      "Cuando la información está separada resulta más difícil revisar un evento de forma ordenada.",
    tag: "Información",
  },
  {
    title: "Protocolos internos",
    description:
      "Cada empresa puede requerir distintas reglas y procesos para dar seguimiento a situaciones relevantes.",
    tag: "Procesos",
  },
];

export function OperatorsChallenges() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="EL RETO"
          title="Un evento de conducción necesita contexto para poder entenderse."
          description="La ubicación por sí sola no siempre explica qué ocurrió durante un recorrido. Algunas operaciones requieren información adicional sobre conducción, trayectoria y eventos registrados."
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

export default OperatorsChallenges;
