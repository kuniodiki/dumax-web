import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const supportPillars = [
  {
    title: "Consultoría",
    description:
      "Evaluación técnica de cajas, remolques, maquinaria y dinámicas de patio o ruta.",
  },
  {
    title: "Configuración",
    description:
      "Ajuste de geocercas, parámetros de alerta, eventos de apertura y sensores del proyecto.",
  },
  {
    title: "Capacitación",
    description:
      "Orientación práctica a despachadores, coordinadores y supervisores de activos.",
  },
  {
    title: "Soporte",
    description:
      "Atención técnica directa y acompañamiento operativo posterior a la instalación.",
  },
];

export function CargoSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & 4 Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="ACOMPAÑAMIENTO DUMAX"
              title="La configuración depende del tipo de activo y de cómo se mueve tu operación."
              description="Nuestro equipo puede ayudarte a definir dispositivos, sensores, geocercas, reglas y herramientas de seguimiento según las necesidades del proyecto."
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

          {/* Right Column: Real Team Photography (Differentiated Composition) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-bg-muted">
              <Image
                src="/images/equipo-dumax-consultores.webp"
                alt="Consultores y especialistas de soporte técnico DUMAX"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-text-inverse">
                <span className="text-caption font-bold block">
                  Consultores técnicos y operativos
                </span>
                <span className="text-[11px] text-text-inverse-secondary block">
                  Asesoría en configuración de activos, geocercas y telemetría DUMAX
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default CargoSupport;
