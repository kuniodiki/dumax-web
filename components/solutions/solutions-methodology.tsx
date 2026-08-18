import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const methodologySteps = [
  {
    step: "01",
    title: "Entendemos",
    description: "Analizamos cómo funciona tu operación, qué necesitas controlar y dónde están los principales retos.",
  },
  {
    step: "02",
    title: "Diseñamos",
    description: "Definimos la combinación de tecnología, plataforma, sensores, reglas e integraciones necesaria.",
  },
  {
    step: "03",
    title: "Implementamos",
    description: "Configuramos e integramos la solución dentro de la operación.",
  },
  {
    step: "04",
    title: "Acompañamos",
    description: "Capacitación, soporte y seguimiento para aprovechar la información y evolucionar la solución.",
  },
];

export function SolutionsMethodology() {
  return (
    <Section className="border-b border-border-light bg-bg-muted">
      <Container>
        <SectionHeader
          eyebrow="DE LA NECESIDAD A LA SOLUCIÓN"
          title="No empezamos por el dispositivo. Empezamos por tu operación."
          description="Un enfoque consultivo estructurado para asegurar que la tecnología responda a los objetivos específicos de cada cliente."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {methodologySteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-border-light bg-surface-light p-7 space-y-4 shadow-sm transition-colors hover:border-brand-green/40 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-display font-black text-brand-green/30 font-mono block">
                  {item.step}
                </span>
                <h3 className="text-h3 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>
              <div className="pt-4 border-t border-border-light/60">
                <span className="text-caption font-mono text-text-muted">Fase metodológica</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center sm:justify-start">
          <Link href="/solicitar-demo">
            <Button variant="primary" size="large">
              Diseñar una solución con DUMAX →
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsMethodology;
