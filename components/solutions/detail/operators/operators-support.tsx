import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const supportPillars = [
  {
    title: "Consultoría",
    description:
      "Evaluación de rutas, tipos de vehículo y necesidades de contexto visual u operativo.",
  },
  {
    title: "Configuración",
    description:
      "Ajuste de parámetros, eventos relevantes y reglas de seguimiento específicas.",
  },
  {
    title: "Capacitación",
    description:
      "Orientación a monitoristas y coordinadores para la interpretación de eventos y datos.",
  },
  {
    title: "Soporte",
    description:
      "Atención técnica y resolución de dudas posterior a la puesta en marcha.",
  },
];

export function OperatorsSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Real Team Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-bg-muted">
              <Image
                src="/images/equipo-dumax-stand.webp"
                alt="Equipo de especialistas DUMAX en soluciones operativas"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-text-inverse">
                <span className="text-caption font-bold block">
                  Asesoría técnica y operativa
                </span>
                <span className="text-[11px] text-text-inverse-secondary block">
                  Especialistas en configuración de telemetría y reglas de conducción DUMAX
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & 4 Pillars with Distinct Card Rhythm */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="ACOMPAÑAMIENTO DUMAX"
              title="La tecnología debe configurarse según tus protocolos de operación."
              description="Nuestro equipo puede ayudarte a definir dispositivos, reglas y herramientas de seguimiento según el tipo de flota y los eventos que necesitas revisar."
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
        </div>
      </Container>
    </Section>
  );
}

export default OperatorsSupport;
