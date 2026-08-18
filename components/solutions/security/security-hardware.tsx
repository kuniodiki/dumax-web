import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const securityDevices = [
  {
    model: "ECO5 Lite",
    category: "Vehículos utilitarios y ligeros",
    image: "/devices/ECO5LITE.jpg",
    description: "Dispositivo telemático para aplicaciones de rastreo y seguimiento vehicular.",
  },
  {
    model: "PRO5 Lite",
    category: "Flotas comerciales",
    image: "/devices/PRO5LITE.jpg",
    description: "Equipo de telemetría orientado a flotas comerciales y monitoreo de variables operativas.",
  },
  {
    model: "GV310LAU",
    category: "Transporte y carga pesada",
    image: "/devices/GV310LAU.webp",
    description: "Dispositivo de seguimiento para unidades de transporte y carga.",
  },
  {
    model: "JM-LL301",
    category: "Remolques y contenedores",
    image: "/devices/CONCOX JM-LL301.jpg",
    description: "Dispositivo de rastreo para cajas de transporte, remolques y maquinaria.",
  },
  {
    model: "ADPLUS Dashcam",
    category: "Video telemática",
    image: "/devices/ADPLUS.png",
    description: "Cámara telemática para registro y seguimiento visual de eventos en cabina y ruta.",
  },
];

export function SecurityHardware() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="TECNOLOGÍA EN CAMPO"
            title="La solución se adapta al activo y al tipo de operación."
            description="DUMAX puede integrar diferentes dispositivos y sensores según el vehículo, activo, variable o evento que se necesita monitorear."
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {securityDevices.map((dev) => (
            <div
              key={dev.model}
              className="rounded-2xl border border-border-light bg-bg-muted p-5 flex flex-col justify-between hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200 group"
            >
              <div className="space-y-3">
                <div className="relative aspect-[4/3] w-full rounded-xl bg-surface-light border border-border-light/60 p-3 flex items-center justify-center overflow-hidden">
                  <Image
                    src={dev.image}
                    alt={dev.model}
                    width={140}
                    height={110}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-text-muted block">
                    {dev.category}
                  </span>
                  <h4 className="text-small font-bold text-text-primary">
                    {dev.model}
                  </h4>
                </div>
                <p className="text-caption text-text-secondary leading-relaxed">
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

export default SecurityHardware;
