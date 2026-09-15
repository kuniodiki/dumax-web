import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const previewPoints = [
  {
    title: "Ubicación y estado",
    description:
      "Visualiza la última posición registrada de los activos y su estado operativo en el mapa.",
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
      "Recibe notificaciones sobre eventos configurados y entradas o salidas de geocercas relevantes.",
    icon: "03",
  },
];

export function CargoProductPreview() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="VISIBILIDAD OPERATIVA"
          title="Consulta activos y eventos desde una vista centralizada."
          description="Las herramientas DUMAX permiten concentrar información de ubicación, recorridos y eventos para facilitar el seguimiento de activos."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Product Screenshot Showcase with Contextual Points */}
        <div className="space-y-10">
          {/* Main Screenshot Container */}
          <div className="relative rounded-2xl border border-border-light bg-bg-muted p-2 sm:p-4 shadow-xl overflow-hidden">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-light border border-border-light/60">
              <Image
                src="/images/PANEL PRINCIPAL DUMAX LITE.png"
                alt="Ejemplo de visualización cartográfica en la plataforma DUMAX Lite"
                fill
                className="object-contain object-top"
                sizes="(max-width: 1200px) 100vw, 1100px"
                priority={false}
              />
            </div>
            <div className="pt-3 px-2 flex flex-col sm:flex-row items-center justify-between text-caption text-text-muted gap-1">
              <span>Ejemplo de visualización cartográfica en DUMAX Lite</span>
              <span>Herramienta para consulta de posiciones, estados y herramientas operativas</span>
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
        </div>
      </Container>
    </Section>
  );
}

export default CargoProductPreview;
