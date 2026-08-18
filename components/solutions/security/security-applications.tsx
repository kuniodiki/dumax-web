import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const applicationCases = [
  {
    title: "Transporte de carga",
    context: "Rutas de larga distancia y unidades pesadas",
    description: "Combinación de monitoreo GPS para tractocamiones, seguimiento de remolques y alertas por desvío de ruta o paradas imprevistas.",
    tools: ["Monitoreo GPS", "Seguridad de Carga", "Geocercas de Ruta"],
  },
  {
    title: "Distribución y reparto",
    context: "Operación urbana e interurbana",
    description: "Seguimiento de cumplimiento de itinerarios, paradas en puntos autorizados y seguimiento de eventos de apertura cuando la configuración lo permita.",
    tools: ["Monitoreo GPS", "Eventos de Apertura", "Trazabilidad de Entrega"],
  },
  {
    title: "Operaciones con combustible",
    context: "Alto consumo o transporte de energéticos",
    description: "Integración de sensores de nivel y telemetría para dar seguimiento a cargas, descargas y consumos en ruta.",
    tools: ["Sensores de Nivel", "Telemetría de Tanque", "Reportes de Consumo"],
  },
  {
    title: "Flotas con operadores",
    context: "Supervisión de personal al volante",
    description: "Herramientas para registro de eventos de manejo, apoyo visual en cabina y botones de asistencia conforme a configuración operativa.",
    tools: ["Hábitos de Manejo", "Video Telemática", "Botón de Asistencia"],
  },
];

export function SecurityApplications() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="APLICACIONES OPERATIVAS"
          title="Una misma flota puede requerir distintos niveles de control."
          description="Las necesidades de seguridad varían según el tipo de vehículo, la naturaleza de la carga, la zona de tránsito y las políticas internas de cada organización."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {applicationCases.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-bg-muted/50 p-6 sm:p-7 space-y-4 hover:border-brand-green/40 hover:bg-surface-light transition-colors"
            >
              <div className="space-y-1">
                <span className="text-caption font-mono text-text-muted block">
                  {item.context}
                </span>
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
              </div>

              <p className="text-small text-text-secondary leading-relaxed">
                {item.description}
              </p>

              <div className="pt-3 border-t border-border-light/60 flex flex-wrap gap-2">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded bg-surface-light border border-border-light px-2.5 py-1 text-caption font-medium text-text-secondary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default SecurityApplications;
