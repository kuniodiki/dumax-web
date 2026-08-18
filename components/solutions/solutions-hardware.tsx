import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const hardwareFeatured = [
  {
    model: "ECO5 Lite",
    category: "Vehículos ligeros y utilitarios",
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
    model: "GL-300W",
    category: "Rastreo portátil",
    image: "/devices/PORTÁTIL GL-300W.webp",
    description: "Localizador portátil autónomo para seguimiento de activos móviles y paquetes.",
  },
  {
    model: "JM-LL301",
    category: "Remolques y maquinaria",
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

const hardwareCategories = [
  "Vehículos",
  "Remolques",
  "Carga",
  "Combustible",
  "Video",
  "Temperatura",
  "Operadores",
];

export function SolutionsHardware() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="HARDWARE & ACCESORIOS"
            title="Tecnología conectada al mundo real."
            description="Integramos dispositivos GPS, telemetría, sensores y accesorios de acuerdo con las necesidades de cada operación."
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

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-border-light">
          <span className="text-caption font-bold text-text-muted self-center mr-2 uppercase tracking-wider">
            Aplicaciones:
          </span>
          {hardwareCategories.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-border-light bg-bg-muted px-3.5 py-1 text-small font-medium text-text-secondary"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Grid of Real Hardware Devices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {hardwareFeatured.map((dev) => (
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

export default SolutionsHardware;
