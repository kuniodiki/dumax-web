import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const previewPoints = [
  {
    title: "Próximos servicios",
    description:
      "Visualiza intervenciones programadas por fecha, kilometraje o intervalos de uso definidos.",
    icon: "01",
  },
  {
    title: "Historial de mantenimiento",
    description:
      "Consulta bitácoras anteriores y trabajos realizados para mantener el registro histórico de la unidad.",
    icon: "02",
  },
  {
    title: "Seguimiento por unidad",
    description:
      "Organiza el estado, servicios y tareas pendientes de cada vehículo o activo de forma individual.",
    icon: "03",
  },
];

export function MaintenanceProductPreview() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="CONTROL OPERATIVO"
          title="Consulta servicios, historial y próximas intervenciones desde una vista centralizada."
          description="La gestión de mantenimiento permite organizar la información de cada unidad y dar seguimiento a servicios e historial desde un mismo entorno operativo."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="space-y-10">
          {/* Main Screenshot Placeholder Container */}
          <div className="relative rounded-2xl border border-border-light bg-bg-muted p-3 sm:p-6 shadow-xl overflow-hidden">
            {/* Visual Frame reserved for Real Anonymized Screenshot */}
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-light border-2 border-dashed border-border-light flex flex-col items-center justify-center p-6 text-center">
              {/* Asset Pending Notice Frame */}
              <div className="max-w-xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-surface-secondary px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                  <span className="text-caption font-mono font-bold text-text-primary tracking-wide">
                    [ASSET PENDING — SCREENSHOT MANTENIMIENTO]
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-small font-semibold text-text-primary">
                    Captura real y anonimizada requerida (DUMAX Pro o DUMAX Premium)
                  </p>
                  <p className="text-caption text-text-secondary leading-relaxed">
                    Mostrando preferentemente alguno de los siguientes elementos operativos:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left pt-1">
                  {[
                    "Lista de unidades",
                    "Servicios programados",
                    "Historial de mantenimiento",
                    "Kilometraje registrado",
                    "Fechas de mantenimiento",
                    "Estado de servicios",
                    "Tareas o recordatorios",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-md bg-bg-muted/80 px-2.5 py-1.5 border border-border-light/60 text-[11px] text-text-secondary"
                    >
                      <span className="text-brand-green font-mono text-[10px]">●</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] font-mono text-text-muted pt-1">
                  Sin logos de proveedores externos, nombres de clientes, placas, correos, IDs ni URLs sensibles.
                </p>
              </div>

              {/* Note: When the anonymized screenshot is delivered, replace the container inner content with:
                  <Image
                    src="/images/mantenimiento-screenshot.webp"
                    alt="Visualización de gestión de mantenimiento en plataforma compatible DUMAX"
                    fill
                    className="object-contain object-top"
                    sizes="(max-width: 1200px) 100vw, 1100px"
                    priority={false}
                  />
              */}
            </div>

            <div className="pt-3 px-2 flex flex-col sm:flex-row items-center justify-between text-caption text-text-muted gap-1">
              <span>Plataforma DUMAX compatible con gestión de mantenimiento</span>
              <span className="font-mono text-[11px]">DUMAX Pro · DUMAX Premium</span>
            </div>
          </div>

          {/* 3 Structured Pillars Below Screenshot Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewPoints.map((pt) => (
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

          {/* Contextual Integration Callout Outside Screenshot */}
          <div className="rounded-xl border border-brand-green/30 bg-surface-secondary p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-caption font-mono text-brand-green font-bold uppercase tracking-wider block">
                COMPATIBILIDAD Y PLANES
              </span>
              <p className="text-small text-text-secondary leading-relaxed max-w-2xl">
                La disponibilidad de módulos avanzados para gestión de servicios e historial depende del plan contratado, los equipos telemáticos instalados y la configuración del proyecto.
              </p>
            </div>
            <span className="shrink-0 text-caption font-mono text-text-muted rounded bg-surface-light px-3 py-1.5 border border-border-light">
              Planes Compatibles
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default MaintenanceProductPreview;
