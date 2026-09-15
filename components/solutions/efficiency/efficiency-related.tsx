import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const relatedCategories = [
  {
    title: "Seguridad",
    slug: "/soluciones/seguridad",
    badge: "Protección de Flota",
    description:
      "Protege vehículos, carga y operadores mediante monitoreo, telemetría y sensores.",
  },
  {
    title: "Tecnología",
    slug: "/soluciones/tecnologia",
    badge: "Integraciones & APIs",
    description:
      "Conecta la información de la operación con otros sistemas empresariales.",
  },
  {
    title: "Cumplimiento",
    slug: "/soluciones/cumplimiento",
    badge: "Trazabilidad",
    description:
      "Organiza evidencia y trazabilidad para apoyar requerimientos aplicables a la operación.",
  },
];

export function EfficiencyRelated() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="SOLUCIONES RELACIONADAS"
          title="La eficiencia también se apoya en seguridad y tecnología."
          description="Integra capas complementarias para proteger tus unidades y vincular la información con tus plataformas empresariales."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {relatedCategories.map((item) => (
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
                <span>Explorar categoría</span>
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencyRelated;
