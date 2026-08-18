import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const ecosystemElements = [
  {
    step: "01",
    title: "Hardware",
    subtitle: "Dispositivos y sensores",
    description: "Equipos telemáticos, sensores y accesorios vehiculares seleccionados para cada tipo de activo.",
  },
  {
    step: "02",
    title: "Telemetría",
    subtitle: "Captura de datos",
    description: "Seguimiento de posición, estados operativos, variables mecánicas y eventos de ruta.",
  },
  {
    step: "03",
    title: "Software",
    subtitle: "Visualización y control",
    description: "Herramientas centralizadas para consulta en mapa, generación de reportes y reglas de operación.",
  },
  {
    step: "04",
    title: "Integraciones",
    subtitle: "Conectividad empresarial",
    description: "Comunicación estructurada con ERP, CRM, TMS y sistemas internos vía APIs y Web Services.",
  },
  {
    step: "05",
    title: "Servicio",
    subtitle: "Acompañamiento",
    description: "Consultoría de implementación, capacitación a usuarios y soporte técnico para tu operación.",
  },
];

export function SolutionsEcosystem() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <SectionHeader
          eyebrow="UN ECOSISTEMA CONECTADO"
          title="Más que rastreo. Una solución alrededor de tu operación."
          description="Combinamos hardware, software, sensores, telemetría, integraciones y acompañamiento especializado para construir soluciones adaptadas a cada operación."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        {/* Continuous Connected Flow */}
        <div className="relative rounded-2xl border border-border-light bg-bg-muted/50 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative">
            {ecosystemElements.map((item, idx) => (
              <div
                key={item.title}
                className={`relative flex flex-col justify-between space-y-4 ${
                  idx > 0 ? "lg:pl-6 lg:border-l lg:border-border-light" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-caption font-mono font-bold text-brand-green">
                      {item.step}
                    </span>
                    <span className="h-px flex-1 bg-border-light lg:hidden" />
                  </div>
                  <div>
                    <h3 className="text-h4 font-bold text-text-primary">
                      {item.title}
                    </h3>
                    <span className="text-caption font-medium text-text-muted block">
                      {item.subtitle}
                    </span>
                  </div>
                  <p className="text-small text-text-secondary leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="h-1 w-6 rounded-full bg-brand-green/30 block" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsEcosystem;
