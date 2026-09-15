import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const pipelineStages = [
  {
    step: "01",
    phase: "FUENTES",
    title: "Fuentes de Operación",
    description: "Vehículos, operadores, recorridos y gastos registrados durante la actividad.",
  },
  {
    step: "02",
    phase: "ORGANIZACIÓN",
    title: "Organización de Datos",
    description: "Organización de la información operativa disponible según cada proceso.",
  },
  {
    step: "03",
    phase: "PLATAFORMA",
    title: "Herramientas DUMAX",
    description: "Módulos de consulta, reglas, parámetros y consolidación de eventos.",
  },
  {
    step: "04",
    phase: "SALIDA",
    title: "Seguimiento y Análisis",
    description: "Reportes estructurados, comparativas de uso e indicadores de actividad.",
  },
  {
    step: "05",
    phase: "ACCIÓN",
    title: "Equipo Operativo",
    description: "Decisiones de mejora y ajuste implementadas por los responsables de la flota.",
  },
];

export function EfficiencyConnected() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <SectionHeader
          eyebrow="EFICIENCIA CONECTADA"
          title="Los datos tienen más valor cuando se observan en conjunto."
          description="La eficiencia puede analizarse a partir de información de conducción, recorridos, mantenimiento, costos y uso de activos dentro de una misma operación."
          alignment="left"
          theme="dark"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Conceptual Connected Telematics Architecture */}
        <div className="rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
            {pipelineStages.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-xl border border-border-dark bg-surface-dark-secondary p-5 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-caption font-mono text-brand-green font-bold">
                      {item.step} · {item.phase}
                    </span>
                    {idx < pipelineStages.length - 1 && (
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
            <span>Modelo conceptual de articulación de información</span>
            <span className="text-brand-green">Análisis integral de flota</span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencyConnected;
