import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const relatedSolutions = [
  {
    title: "Ecodriving",
    slug: "/soluciones/eficiencia/ecodriving",
    badge: "Hábitos y Eventos",
    description:
      "Analiza eventos y patrones de conducción.",
  },
  {
    title: "Eficiencia de flota",
    slug: "/soluciones/eficiencia/eficiencia-flota",
    badge: "Uso de Activos",
    description:
      "Consulta actividad, uso e inactividad de activos.",
  },
  {
    title: "Costos de operación",
    slug: "/soluciones/eficiencia/costos-operacion",
    badge: "Control de Gastos",
    description:
      "Organiza información relacionada con gastos y uso de flota.",
  },
];

export function MaintenanceRelated() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="SOLUCIONES RELACIONADAS"
          title="Conecta mantenimiento con otras áreas de eficiencia."
          description="Integra el seguimiento de servicios con el comportamiento de conducción, el aprovechamiento de activos y el control de costos operativos."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {relatedSolutions.map((item) => (
            <Link
              key={item.title}
              href={item.slug}
              className="rounded-2xl border border-border-light bg-bg-muted/50 p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 hover:bg-surface-light transition-all duration-200 group"
            >
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  {item.badge}
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light/60 flex items-center justify-between text-small font-bold text-brand-green">
                <span>Conocer solución</span>
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default MaintenanceRelated;
