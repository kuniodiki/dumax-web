import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const industriesData = [
  {
    title: "Transporte de carga",
    description: "Seguimiento de unidades pesadas, apoyo al control de combustible, monitoreo de remolques y eventos en ruta.",
  },
  {
    title: "Logística y distribución",
    description: "Herramientas para visibilidad de última milla, seguimiento de itinerarios y monitoreo de entregas.",
  },
  {
    title: "Transporte de personal",
    description: "Seguimiento de rutas, horarios de paso, control de paradas y hábitos de conducción.",
  },
  {
    title: "Construcción y maquinaria",
    description: "Monitoreo de horas de motor, seguimiento de combustible y delimitación de zonas de trabajo.",
  },
  {
    title: "Servicios y técnicos en campo",
    description: "Visibilidad de unidades en campo, seguimiento de recorridos y apoyo a la coordinación operativa.",
  },
  {
    title: "Agricultura y agroindustria",
    description: "Seguimiento de maquinaria agrícola, áreas trabajadas y traslados de equipo.",
  },
];

export function SolutionsIndustries() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="ADAPTACIÓN SECTORIAL"
            title="Soluciones adaptadas a distintas operaciones."
            description="La tecnología telemática cobra valor real cuando se ajusta a los retos operativos y normativos de cada sector productivo."
            alignment="left"
            theme="light"
            className="max-w-2xl"
          />
          <Link href="/industrias" className="shrink-0">
            <Button variant="secondary" size="default" className="w-full sm:w-auto">
              Explorar industrias →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industriesData.map((ind) => (
            <div
              key={ind.title}
              className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 space-y-3 shadow-sm hover:border-brand-green/40 transition-colors"
            >
              <h3 className="text-h4 font-bold text-text-primary">
                {ind.title}
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                {ind.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsIndustries;
