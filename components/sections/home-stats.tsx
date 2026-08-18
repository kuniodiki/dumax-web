import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

const stats = [
  {
    value: "+20,000",
    label: "Dispositivos instalados",
    description: "Operando en flotas comerciales y de transporte en todo el país.",
  },
  {
    value: "1,398",
    label: "Clientes",
    description: "Empresas que confían su operación y seguridad en DUMAX.",
  },
  {
    value: "+10 años",
    label: "de experiencia",
    description: "Desarrollando soluciones de telemetría y seguridad operativa.",
  },
  {
    value: "Cobertura",
    label: "nacional",
    description: "Atención técnica e infraestructura de conectividad en todo México.",
  },
];

export function HomeStats() {
  return (
    <Section className="border-b border-border-light bg-surface-light py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {stats.map((stat) => {
            const isWordMetric = stat.value === "Cobertura";
            return (
              <div
                key={stat.label}
                className="space-y-1 rounded-xl border border-border-light bg-bg-muted p-5 sm:p-6 transition-colors duration-150 hover:border-brand-green/40"
              >
                <span
                  className={`font-bold text-text-primary block tracking-tight ${
                    isWordMetric
                      ? "text-[1.875rem] sm:text-[2.25rem] lg:text-[2.625rem] leading-[1.08]"
                      : "text-display sm:text-h1"
                  }`}
                >
                  {stat.value}
                </span>
                <span className="text-body font-bold text-text-primary block">
                  {stat.label}
                </span>
                <p className="text-small text-text-secondary pt-1 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default HomeStats;
