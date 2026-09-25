import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const relevantHardware = [
  {
    model: "ECO5 Lite",
    category: "Vehículos ligeros y comerciales",
    image: "/devices/ECO5LITE.jpg",
    description:
      "Dispositivo telemático para aplicaciones de rastreo y seguimiento vehicular.",
  },
  {
    model: "PRO5 Lite",
    category: "Flotas comerciales y transporte",
    image: "/devices/PRO5LITE.jpg",
    description:
      "Equipo de telemetría orientado a flotas comerciales y monitoreo de variables operativas.",
  },
  {
    model: "GV310LAU",
    category: "Transporte y carga pesada",
    image: "/devices/GV310LAU.webp",
    description:
      "Dispositivo de seguimiento para unidades de transporte y carga.",
  },
];

export function EcodrivingHardware() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="TECNOLOGÍA EN CAMPO"
            title="La calidad del análisis depende de la información disponible."
            description="DUMAX puede integrar dispositivos telemáticos compatibles según la unidad, el plan y las variables requeridas para el proyecto."
            alignment="left"
            theme="light"
            className="max-w-2xl"
          />
          <Link href="/accesorios" className="shrink-0">
            <Button variant="secondary" size="default" className="w-full sm:w-auto">
              Conocer hardware y accesorios →
            </Button>
          </Link>
        </div>

        <div className="mb-6 flex items-center gap-2">
          <span className="text-caption font-mono text-brand-green font-bold">●</span>
          <span className="text-caption font-medium text-text-secondary">
            Selección de dispositivos telemáticos compatibles con registro de aceleraciones y eventos de conducción según la configuración del proyecto.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {relevantHardware.map((dev) => (
            <div
              key={dev.model}
              className="rounded-2xl border border-border-light bg-bg-muted p-6 flex flex-col justify-between hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200 group"
            >
              <div className="space-y-4">
                <div className="relative aspect-[4/3] w-full rounded-xl bg-surface-light border border-border-light/60 p-4 flex items-center justify-center overflow-hidden">
                  <Image
                    src={dev.image}
                    alt={dev.model}
                    width={180}
                    height={140}
                    style={{ width: "auto", height: "auto" }}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <span className="text-caption font-mono text-text-muted block">
                    {dev.category}
                  </span>
                  <h3 className="text-h4 font-bold text-text-primary">
                    {dev.model}
                  </h3>
                </div>
                <p className="text-small text-text-secondary leading-relaxed">
                  {dev.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EcodrivingHardware;
