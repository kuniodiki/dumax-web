import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const techModules = [
  {
    title: "Telemetría",
    description:
      "Captura de datos de posición, velocidad, estados de motor y sensores compatibles según la unidad.",
    category: "Hardware & Datos",
  },
  {
    title: "Módulos de mantenimiento",
    description:
      "Control de servicios por kilometraje u horas de motor y registro de historial operativo de taller.",
    category: "Gestión Preventiva",
  },
  {
    title: "Herramientas de logística",
    description:
      "Organización de rutas, puntos de entrega y control de pedidos durante la operación de reparto.",
    category: "Distribución",
  },
  {
    title: "Formularios",
    description:
      "Digitalización de checklists pre-viaje e inspecciones de campo con evidencia disponible.",
    category: "Procesos Digitales",
  },
  {
    title: "Reportes",
    description:
      "Estructuración de información para consulta periódica, seguimiento de costos y análisis de uso.",
    category: "Analítica Operativa",
  },
  {
    title: "Integraciones",
    description:
      "Conexión de información operativa con otros sistemas empresariales mediante APIs o Web Services.",
    category: "Conectividad",
  },
];

export function EfficiencyTechnology() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="TECNOLOGÍA APLICADA"
            title="Cada necesidad puede requerir una combinación distinta de herramientas."
            description="DUMAX puede integrar plataformas, módulos y dispositivos según el tipo de operación y la información que se necesita administrar."
            alignment="left"
            theme="light"
            className="max-w-2xl"
          />
          <Link href="/soluciones/tecnologia" className="shrink-0">
            <Button variant="secondary" size="default" className="w-full sm:w-auto">
              Explorar tecnología →
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techModules.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-bg-muted/50 p-6 sm:p-7 flex flex-col justify-between space-y-3 hover:border-brand-green/40 hover:bg-surface-light transition-all duration-200"
            >
              <div className="space-y-2.5">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  {item.category}
                </span>
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-border-light/60">
                <span className="h-1 w-6 rounded-full bg-brand-green/30 block" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencyTechnology;
