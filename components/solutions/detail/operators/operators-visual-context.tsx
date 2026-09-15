import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const contextPillars = [
  {
    title: "Recorrido y ubicación",
    description:
      "Relaciona el punto exacto de la ruta donde ocurrió la situación con el historial del trayecto.",
    icon: "01",
  },
  {
    title: "Evento registrado",
    description:
      "Identifica el tipo de evento registrado por los dispositivos y parámetros configurados.",
    icon: "02",
  },
  {
    title: "Contexto disponible",
    description:
      "Revisa los elementos de contexto generados para dar seguimiento a los protocolos internos de la empresa.",
    icon: "03",
  },
];

export function OperatorsVisualContext() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="CONTEXTO DE OPERACIÓN"
          title="Telemetría y video pueden complementar la lectura de un evento."
          description="La combinación de datos de trayecto con tecnologías visuales permite entender con mayor claridad situaciones registradas durante la conducción."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Physical Technology Showcase with Real Hardware Reference */}
        <div className="space-y-10">
          {/* Main Visual Reference Container */}
          <div className="rounded-2xl border border-border-light bg-bg-muted p-6 sm:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Real Hardware Reference Image */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="relative aspect-[4/3] w-full max-w-sm rounded-xl bg-surface-light border border-border-light/60 p-6 flex items-center justify-center overflow-hidden">
                  <Image
                    src="/devices/ADPLUS.png"
                    alt="Dispositivo telemático ADPLUS para registro visual de eventos"
                    width={260}
                    height={195}
                    className="max-h-full max-w-full object-contain"
                    priority={false}
                  />
                </div>
                <div className="pt-3 text-center">
                  <span className="text-caption font-mono font-medium text-text-muted">
                    Referencia física de hardware compatible
                  </span>
                </div>
              </div>

              {/* Right Column: Neutral Description & Contextual Scope */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-2">
                  <span className="text-caption font-mono text-brand-green font-bold uppercase tracking-wider block">
                    TECNOLOGÍA DE REFERENCIA
                  </span>
                  <h3 className="text-h3 font-bold text-text-primary">
                    ADPLUS Dashcam
                  </h3>
                  <p className="text-body text-text-secondary leading-relaxed">
                    Cámara telemática para aplicaciones de registro y seguimiento visual de eventos en operación.
                  </p>
                </div>

                <div className="rounded-xl border border-border-light bg-surface-light p-4 space-y-2">
                  <span className="text-small font-bold text-text-primary block">
                    Integración con telemetría en ruta
                  </span>
                  <p className="text-small text-text-secondary leading-relaxed">
                    Permite vincular eventos registrados por la unidad con elementos visuales que facilitan el análisis y la toma de decisiones del equipo operativo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Structured Pillars Below Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contextPillars.map((pt) => (
              <div
                key={pt.title}
                className="rounded-xl border border-border-light bg-bg-muted/50 p-6 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-caption font-mono text-brand-green font-bold">
                    {pt.icon}
                  </span>
                  <h4 className="text-small font-bold text-text-primary">
                    {pt.title}
                  </h4>
                </div>
                <p className="text-small text-text-secondary leading-relaxed">
                  {pt.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default OperatorsVisualContext;
