import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const supportPillars = [
  {
    title: "Consultoría",
    description:
      "Definición de criterios de servicio, unidades prioritarias y requerimientos del proyecto.",
  },
  {
    title: "Configuración",
    description:
      "Ajuste de parámetros de kilometraje, intervalos de fecha y reglas de registro en plataforma.",
  },
  {
    title: "Capacitación",
    description:
      "Orientación a coordinadores, encargados de taller y administradores de flota.",
  },
  {
    title: "Soporte",
    description:
      "Acompañamiento técnico continuo y resolución de dudas durante la operación diaria.",
  },
];

export function MaintenanceSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Real Team Photography */}
          <div className="lg:col-span-5">
            {/* [ASSET PENDING — FOTO EQUIPO DUMAX MANTENIMIENTO]: Foto horizontal de personal técnico o consultores revisando información operativa. Actualmente se utiliza la fotografía oficial del equipo técnico DUMAX. */}
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border-light bg-bg-muted">
              <Image
                src="/images/equipo-dumax-oficina.webp"
                alt="Equipo técnico y consultores DUMAX revisando información operativa"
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
                  Especialistas DUMAX en configuración de flotas y seguimiento preventivo
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & 4 Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              eyebrow="ACOMPAÑAMIENTO DUMAX"
              title="Una herramienta funciona mejor cuando se adapta a tu operación."
              description="Nuestro equipo puede ayudarte a definir criterios, organizar el seguimiento y capacitar a los usuarios responsables del mantenimiento."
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

export default MaintenanceSupport;
