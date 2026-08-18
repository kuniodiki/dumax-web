import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const relatedSolutions = [
  {
    title: "Eficiencia Operativa",
    slug: "/soluciones/eficiencia",
    eyebrow: "OPTIMIZACIÓN & COSTOS",
    description: "Ecodriving, planeación logística, control de mantenimiento preventivo y métricas de utilización de flota.",
  },
  {
    title: "Tecnología e Integraciones",
    slug: "/soluciones/tecnologia",
    eyebrow: "DATOS & CONECTIVIDAD",
    description: "Conexión de datos telemáticos con ERP, CRM, TMS, APIs abiertas y desarrollo de módulos a la medida.",
  },
  {
    title: "Cumplimiento y Trazabilidad",
    slug: "/soluciones/cumplimiento",
    eyebrow: "EVIDENCIA & CONTROL",
    description: "Historial de recorridos, formularios digitales y registro de información para requerimientos operativos.",
  },
];

export function SecurityRelated() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="PORTAFOLIO INTEGRAL"
          title="Soluciones complementarias para tu flota."
          description="La seguridad operativa se potencia cuando se vincula con la eficiencia de recursos y la integración tecnológica de la empresa."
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
                <span className="text-caption font-mono font-bold text-brand-green block">
                  {item.eyebrow}
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light/60 flex items-center justify-between text-small font-bold text-brand-green">
                <span>Explorar solución</span>
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default SecurityRelated;
