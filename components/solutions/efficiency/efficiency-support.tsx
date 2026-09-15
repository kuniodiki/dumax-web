import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const supportPillars = [
  {
    title: "Consultoría",
    description:
      "Diagnóstico de flujos de trabajo, necesidades de mantenimiento, rutas y uso de activos.",
  },
  {
    title: "Configuración",
    description:
      "Habilitación de módulos, reglas, formularios y reportes acordes con el objetivo del proyecto.",
  },
  {
    title: "Capacitación",
    description:
      "Orientación a coordinadores, despachadores, personal de taller y supervisores de flota.",
  },
  {
    title: "Soporte",
    description:
      "Atención técnica directa y acompañamiento operativo posterior a la puesta en marcha.",
  },
];

export function EfficiencySupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & 4 Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="ACOMPAÑAMIENTO DUMAX"
              title="La herramienta adecuada depende de cómo opera tu empresa."
              description="Nuestro equipo puede ayudarte a definir qué información necesitas, qué módulos utilizar y cómo configurar el seguimiento para que tenga sentido dentro de tu operación."
              alignment="left"
              theme="light"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {supportPillars.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-light bg-bg-muted/60 p-4 space-y-1.5 hover:border-brand-green/30 transition-colors"
                >
                  <h4 className="text-small font-bold text-text-primary">
                    {item.title}
                  </h4>
                  <p className="text-caption text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Real Team Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-bg-muted">
              <Image
                src="/images/equipo-dumax-consultores.webp"
                alt="Consultores y especialistas de soporte DUMAX"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-text-inverse">
                <span className="text-caption font-bold block">
                  Consultores de eficiencia y soporte operativo
                </span>
                <span className="text-[11px] text-text-inverse-secondary block">
                  Acompañamiento especializado para proyectos de flota DUMAX
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencySupport;
