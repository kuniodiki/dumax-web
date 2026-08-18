import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const securitySolutions = [
  {
    title: "Monitoreo GPS",
    slug: "/soluciones/seguridad/monitoreo-gps",
    description: "Consulta ubicación, recorridos, estados y eventos relevantes para dar seguimiento a la operación.",
    highlight: "Ubicación y eventos de ruta",
  },
  {
    title: "Seguridad para carga",
    slug: "/soluciones/seguridad/seguridad-carga",
    description: "Integra tecnologías de seguimiento y sensores para fortalecer el control sobre cajas, remolques y carga.",
    highlight: "Control de remolques y carga",
  },
  {
    title: "Seguridad para operadores",
    slug: "/soluciones/seguridad/seguridad-operadores",
    description: "Combina telemetría y tecnologías de video compatibles para apoyar el seguimiento de eventos de conducción.",
    highlight: "Seguimiento y apoyo en ruta",
  },
  {
    title: "Control de combustible",
    slug: "/soluciones/seguridad/control-combustible",
    description: "Integra sensores y telemetría para dar seguimiento a niveles, cargas, descargas y comportamiento del combustible.",
    highlight: "Seguimiento de niveles y consumo",
  },
];

export function SolutionsSecurity() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="PILAR DE SEGURIDAD OPERATIVA"
            title="Visibilidad para actuar cuando más importa."
            description="Conoce el estado de tus unidades, identifica eventos relevantes y utiliza herramientas de seguimiento y seguridad adaptadas a tu operación."
            alignment="left"
            theme="dark"
            className="max-w-2xl"
          />
          <Link href="/soluciones/seguridad" className="shrink-0">
            <Button variant="dark" size="default" className="w-full sm:w-auto">
              Ver soluciones de seguridad →
            </Button>
          </Link>
        </div>

        {/* 2x2 Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {securitySolutions.map((item) => (
            <Link
              key={item.title}
              href={item.slug}
              className="group rounded-2xl border border-border-dark bg-surface-dark p-7 sm:p-8 transition-all duration-200 hover:border-brand-green/50 hover:bg-surface-dark-secondary flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-caption font-mono text-brand-green uppercase tracking-wider block">
                  {item.highlight}
                </span>
                <h3 className="text-h3 font-bold text-text-inverse group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>
                <p className="text-body text-text-inverse-secondary leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-border-dark/60 flex items-center justify-between text-small font-medium text-text-inverse-secondary group-hover:text-brand-green">
                <span>Conocer detalles</span>
                <span className="transform transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsSecurity;
