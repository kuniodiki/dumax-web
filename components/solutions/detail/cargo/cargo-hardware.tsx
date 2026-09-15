import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const relevantDevices = [
  {
    model: "JM-LL301",
    category: "Remolques y maquinaria",
    image: "/devices/CONCOX JM-LL301.jpg",
    description:
      "Dispositivo de rastreo para cajas de transporte, remolques y maquinaria.",
  },
  {
    model: "GL-300W",
    category: "Rastreo portátil",
    image: "/devices/PORTÁTIL GL-300W.webp",
    description:
      "Localizador portátil autónomo para seguimiento de activos móviles y paquetes.",
  },
  {
    model: "GV310LAU",
    category: "Transporte y carga pesada",
    image: "/devices/GV310LAU.webp",
    description:
      "Dispositivo de seguimiento para unidades de transporte y carga.",
  },
];

export function CargoHardware() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="TECNOLOGÍA EN CAMPO"
            title="El dispositivo se selecciona según el tipo de activo y la operación."
            description="DUMAX puede integrar equipos de rastreo y sensores compatibles según el tipo de caja, remolque, maquinaria o activo que se necesita monitorear."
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
            Selección de dispositivos relevantes para este tipo de operación
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {relevantDevices.map((dev) => (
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

export default CargoHardware;
