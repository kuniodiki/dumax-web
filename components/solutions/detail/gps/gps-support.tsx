import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const supportPillars = [
  {
    title: "Consultoría",
    description: "Evaluación inicial de unidades, tipos de ruta y necesidades de visualización de la empresa.",
  },
  {
    title: "Configuración",
    description: "Definición de geocercas, parámetros de alerta, eventos y reglas de operación del proyecto.",
  },
  {
    title: "Capacitación",
    description: "Orientación práctica a despachadores, coordinadores y monitoristas para el uso de la plataforma.",
  },
  {
    title: "Soporte",
    description: "Atención técnica directa y acompañamiento posterior a la implementación.",
  },
];

export function GpsSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Real Team Photography */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-bg-muted">
              <Image
                src="/images/equipo-dumax-oficina.webp"
                alt="Equipo técnico y especialistas de soporte DUMAX"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-text-inverse">
                <span className="text-caption font-bold block">
                  Equipo de soporte y capacitación
                </span>
                <span className="text-[11px] text-text-inverse-secondary block">
                  Acompañamiento técnico y operativo DUMAX
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & 4 Pillars */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <SectionHeader
              eyebrow="ACOMPAÑAMIENTO DUMAX"
              title="La plataforma es solo una parte de la solución."
              description="Nuestro equipo puede ayudarte a definir la configuración, capacitar usuarios y adaptar el seguimiento a las necesidades de tu operación."
              alignment="left"
              theme="light"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {supportPillars.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-light bg-bg-muted/60 p-4 space-y-1.5"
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

export default GpsSupport;
