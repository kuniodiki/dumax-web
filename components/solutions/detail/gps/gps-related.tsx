import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const relatedSolutions = [
  {
    title: "Seguridad para carga",
    slug: "/soluciones/seguridad/seguridad-carga",
    badge: "Custodia de Activos",
    description: "Complementa el seguimiento de unidades con tecnologías orientadas al control de cajas, remolques y activos.",
  },
  {
    title: "Seguridad para operadores",
    slug: "/soluciones/seguridad/seguridad-operadores",
    badge: "Seguimiento en Cabina",
    description: "Agrega contexto sobre determinados eventos de conducción mediante telemetría y tecnologías compatibles.",
  },
  {
    title: "Control de combustible",
    slug: "/soluciones/seguridad/control-combustible",
    badge: "Control de Insumo",
    description: "Integra seguimiento de niveles, cargas y descargas cuando la operación lo requiere.",
  },
];

export function GpsRelated() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="SOLUCIONES COMPLEMENTARIAS"
          title="El monitoreo GPS puede ser el punto de partida."
          description="Añade capas de control sobre carga, operadores o combustible según evolucionen los requerimientos de tu flota."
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

export default GpsRelated;
