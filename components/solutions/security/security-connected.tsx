import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const flowSteps = [
  {
    step: "01",
    phase: "CAPTURA",
    title: "GPS, Sensores & Video",
    description: "Equipos en vehículos, remolques y cabina generan datos sobre la operación.",
  },
  {
    step: "02",
    phase: "TRANSMISIÓN",
    title: "Telemetría & Eventos",
    description: "Información de variables de ruta, estados y eventos relevantes de la operación.",
  },
  {
    step: "03",
    phase: "CENTRALIZACIÓN",
    title: "Plataformas DUMAX",
    description: "Consulta y organización de información operativa mediante las herramientas disponibles en DUMAX.",
  },
  {
    step: "04",
    phase: "SALIDA",
    title: "Alertas & Reportes",
    description: "Notificaciones estructuradas, historiales y paneles de consulta.",
  },
  {
    step: "05",
    phase: "ACCIÓN",
    title: "Equipo Operativo",
    description: "Monitoreo, toma de decisiones y aplicación de protocolos internos.",
  },
];

export function SecurityConnected() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <SectionHeader
          eyebrow="SEGURIDAD CONECTADA"
          title="La información tiene más valor cuando se conecta."
          description="Las soluciones de seguridad pueden combinar dispositivos, sensores, plataformas, reglas y notificaciones para construir una vista más completa de la operación."
          alignment="left"
          theme="dark"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Conceptual Integration Flow */}
        <div className="rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <span className="text-caption font-mono text-text-muted uppercase tracking-wider block">
              Flujo Conceptual de Seguridad Operativa
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {flowSteps.map((item, idx) => (
              <div
                key={item.title}
                className="relative flex flex-col justify-between rounded-xl border border-border-dark bg-surface-dark-secondary p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-caption font-mono text-brand-green font-bold">
                      {item.step} · {item.phase}
                    </span>
                    {idx < flowSteps.length - 1 && (
                      <span className="hidden lg:inline text-text-muted font-mono text-small">
                        →
                      </span>
                    )}
                  </div>
                  <h4 className="text-small font-bold text-text-inverse">
                    {item.title}
                  </h4>
                  <p className="text-caption text-text-inverse-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="h-1 w-5 rounded-full bg-brand-green/40 block" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border-dark/60 flex flex-col sm:flex-row items-center justify-between text-caption text-text-inverse-secondary gap-2">
            <span>Esquema conceptual de articulación de datos</span>
            <span className="text-brand-green">Adaptable a protocolos de cada empresa</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default SecurityConnected;
