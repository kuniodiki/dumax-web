import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const dataSources = [
  {
    title: "Kilometraje acumulado",
    category: "Uso por distancia",
    description:
      "Registro de distancias recorridas para programar y dar seguimiento a servicios basados en kilometraje.",
  },
  {
    title: "Horas de motor",
    category: "Uso por tiempo",
    description:
      "Información de horas de trabajo para unidades con operación en ralentí, maquinaria pesada o transporte.",
  },
  {
    title: "Telemetría vehicular",
    category: "Dispositivos compatibles",
    description:
      "Dispositivos telemáticos seleccionados según unidad y proyecto para comunicar variables disponibles a la plataforma.",
  },
];

export function MaintenanceHardware() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="DATOS PARA EL MANTENIMIENTO"
            title="El seguimiento mejora cuando existe información consistente de cada unidad."
            description="Según el proyecto, DUMAX puede utilizar información de kilometraje, uso y telemetría disponible para complementar el seguimiento de mantenimiento."
            alignment="left"
            theme="light"
            className="max-w-2xl"
          />
          <Link href="/accesorios" className="shrink-0">
            <Button variant="secondary" size="default" className="w-full sm:w-auto">
              Conocer hardware y accesorios →
            </Button>
          </Link>
        </div>

        <div className="mb-6 flex items-center gap-2">
          <span className="text-caption font-mono text-brand-green font-bold">●</span>
          <span className="text-caption font-medium text-text-secondary">
            Dispositivos telemáticos seleccionados según unidad y proyecto.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {dataSources.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-bg-muted p-6 flex flex-col justify-between hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200 group"
            >
              <div className="space-y-3">
                <span className="text-caption font-mono text-brand-green font-bold uppercase tracking-wider block">
                  {item.category}
                </span>
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light/60 flex items-center justify-between text-caption text-text-muted">
                <span>Información operativa</span>
                <span className="font-mono text-brand-green">DUMAX</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default MaintenanceHardware;
