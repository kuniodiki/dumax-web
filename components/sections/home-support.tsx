import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const pillars = [
  {
    number: "01",
    title: "Consultoría",
    desc: "Configuramos soluciones considerando las necesidades reales de cada operación.",
  },
  {
    number: "02",
    title: "Capacitación",
    desc: "Ayudamos a los equipos a aprovechar mejor las herramientas disponibles.",
  },
  {
    number: "03",
    title: "Soporte",
    desc: "Acompañamiento operativo para resolver necesidades relacionadas con el servicio.",
  },
  {
    number: "04",
    title: "Tecnología",
    desc: "Ingeniería, integraciones y desarrollos para adaptar la solución a procesos específicos.",
  },
];

export function HomeSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="ACOMPAÑAMIENTO DUMAX"
          title="Tecnología acompañada por personas."
          description="La tecnología es más efectiva cuando se combina con entendimiento operativo y soporte cercano en cada etapa de implementación."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border-light bg-bg-muted p-6 sm:p-7 space-y-3 transition-colors hover:border-brand-green/40"
            >
              <span className="text-eyebrow font-bold text-text-muted">
                {item.number}
              </span>
              <h3 className="text-h3 font-bold text-text-primary">
                {item.title}
              </h3>
              <p className="text-small text-text-secondary leading-relaxed pt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default HomeSupport;
