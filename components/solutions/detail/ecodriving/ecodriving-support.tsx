import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const supportPillars = [
  {
    title: "Consultoría",
    description:
      "Evaluación de necesidades de conducción, tipo de unidades y objetivos operativos del proyecto.",
  },
  {
    title: "Configuración",
    description:
      "Ajuste de parámetros de aceleración, frenado, giros y reglas de eventos en plataforma compatible.",
  },
  {
    title: "Capacitación",
    description:
      "Orientación a supervisores y coordinadores para la interpretación de los reportes y eventos.",
  },
  {
    title: "Soporte",
    description:
      "Asistencia técnica directa y acompañamiento operativo posterior a la puesta en marcha.",
  },
];

export function EcodrivingSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Real Team Photography */}
          <div className="lg:col-span-5">
            {/* [ASSET PENDING — FOTO EQUIPO DUMAX]: Fotografía horizontal real del equipo DUMAX de soporte, ingeniería o capacitación trabajando con plataforma o cliente. Actualmente se utiliza la fotografía oficial del equipo de consultores DUMAX. */}
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-bg-muted">
              <Image
                src="/images/equipo-dumax-consultores.webp"
                alt="Equipo de especialistas, soporte y capacitación DUMAX"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-text-inverse">
                <span className="text-caption font-bold block">
                  Acompañamiento técnico y operativo
                </span>
                <span className="text-[11px] text-text-inverse-secondary block">
                  Especialistas DUMAX en configuración de eventos y análisis de conducción
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & 4 Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="ACOMPAÑAMIENTO DUMAX"
              title="Los datos necesitan contexto para convertirse en decisiones útiles."
              description="Nuestro equipo puede ayudarte a definir eventos, reglas y herramientas según las necesidades de conducción y seguimiento de tu operación."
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

export default EcodrivingSupport;
