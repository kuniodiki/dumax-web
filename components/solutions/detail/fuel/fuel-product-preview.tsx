import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const previewPoints = [
  {
    title: "Ubicación y estado",
    description:
      "Visualiza la última posición registrada de las unidades y su estado actual en el mapa.",
    icon: "01",
  },
  {
    title: "Recorridos e historial",
    description:
      "Revisa trayectorias anteriores, puntos de detención y tiempos de permanencia registrados.",
    icon: "02",
  },
  {
    title: "Eventos configurados",
    description:
      "Recibe notificaciones sobre eventos configurados y reglas operativas relevantes.",
    icon: "03",
  },
];

export function FuelProductPreview() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="VISIBILIDAD OPERATIVA"
          title="Relaciona combustible, recorrido y eventos en una misma operación."
          description="Las herramientas DUMAX pueden concentrar información operativa para apoyar el seguimiento del combustible junto con otros datos disponibles de la unidad."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Product Screenshot Showcase with Contextual Points */}
        <div className="space-y-8">
          {/* Main Screenshot Container */}
          <div className="relative rounded-2xl border border-border-light bg-bg-muted p-2 sm:p-4 shadow-xl overflow-hidden">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-light border border-border-light/60">
              <Image
                src="/images/PANEL PRINCIPAL DUMAX LITE.png"
                alt="Ejemplo de vista general de plataforma en DUMAX Lite con mapa y herramientas operativas"
                fill
                className="object-contain object-top"
                sizes="(max-width: 1200px) 100vw, 1100px"
                priority={false}
              />
            </div>
            <div className="pt-3 px-2 flex flex-col sm:flex-row items-center justify-between text-caption text-text-muted gap-1">
              <span>Ejemplo de vista general de plataforma en DUMAX Lite</span>
              <span>Visualización de unidades, estados y herramientas de consulta</span>
            </div>
          </div>

          {/* 3 Structured Pillars Below Screenshot */}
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
                INTEGRACIÓN DE VARIABLES OPERATIVAS
              </span>
              <p className="text-small text-text-secondary leading-relaxed max-w-2xl">
                El seguimiento de combustible puede integrarse como información adicional en plataforma según los requerimientos, el tipo de sensor y la configuración técnica de cada proyecto.
              </p>
            </div>
            <span className="shrink-0 text-caption font-mono text-text-muted rounded bg-surface-light px-3 py-1.5 border border-border-light">
              Módulo Opcional
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default FuelProductPreview;
