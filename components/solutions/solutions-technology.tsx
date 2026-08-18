import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

const techCapabilities = [
  {
    title: "Integraciones empresariales",
    description: "Conectamos la información de tu flota con ERP, CRM y TMS existentes para apoyar la gestión operativa y administrativa.",
    tags: ["ERP", "CRM", "TMS", "Sistemas Internos"],
  },
  {
    title: "APIs y Web Services",
    description: "Mecanismos estructurados para consultar información de ubicación, estados y eventos desde otras plataformas.",
    tags: ["REST API", "Web Services", "JSON"],
  },
  {
    title: "Desarrollo a la medida",
    description: "Desarrollo de módulos, flujos de trabajo y herramientas adaptadas a los procesos específicos de tu empresa.",
    tags: ["Módulos a la Medida", "Procesos Específicos", "Reglas Operativas"],
  },
  {
    title: "Reportes personalizados",
    description: "Generación de tableros de Business Intelligence e informes periódicos con los indicadores clave de tu operación.",
    tags: ["Business Intelligence", "Reportes Periódicos", "KPIs"],
  },
];

export function SolutionsTechnology() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        {/* Header Block */}
        <div className="max-w-3xl space-y-4 mb-12 sm:mb-16">
          <span className="text-eyebrow text-brand-green font-medium tracking-wider">
            TECNOLOGÍA E INTEGRACIONES
          </span>
          <h2 className="text-h2 sm:text-h1 font-bold text-text-inverse tracking-tight">
            Haz que los datos de tu flota trabajen con el resto de tu empresa.
          </h2>
          <p className="text-body-lg text-text-inverse-secondary leading-relaxed">
            Integra información de dispositivos y plataformas con sistemas internos, automatiza procesos y construye herramientas ajustadas a la forma en que opera tu negocio.
          </p>
        </div>

        {/* Visual Architecture Diagram (Enterprise Pipeline Flow) */}
        <div className="rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-10 mb-12 shadow-2xl">
          <div className="text-center mb-8">
            <span className="text-caption font-mono text-text-muted uppercase tracking-wider block">
              Flujo de Información & Ecosistema de Integración
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Step 1: Input (Field Data) */}
            <div className="lg:col-span-3 space-y-3">
              <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-5 space-y-2">
                <span className="text-caption font-mono text-brand-green">01 · ORIGEN</span>
                <h4 className="text-small font-bold text-text-inverse">Flota & Sensores</h4>
                <p className="text-caption text-text-inverse-secondary leading-relaxed">
                  Vehículos, telemetría, dispositivos de rastreo y sensores en campo.
                </p>
              </div>
            </div>

            {/* Pipeline Arrow 1 */}
            <div className="hidden lg:flex lg:col-span-1 justify-center text-brand-green font-mono text-body">
              →
            </div>

            {/* Step 2: Core Processing (DUMAX Engine) */}
            <div className="lg:col-span-4 space-y-3">
              <div className="rounded-xl border border-brand-green/50 bg-brand-charcoal p-6 space-y-3 shadow-lg ring-1 ring-brand-green/20">
                <div className="flex items-center justify-between">
                  <span className="text-caption font-mono text-brand-green font-bold">02 · PROCESAMIENTO</span>
                  <span className="h-2 w-2 rounded-full bg-brand-green" />
                </div>
                <h4 className="text-body font-bold text-text-inverse">Plataformas e Integración DUMAX</h4>
                <p className="text-small text-text-inverse-secondary leading-relaxed">
                  Concentración de información, reglas operativas y disponibilización de datos para sistemas externos.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="rounded bg-surface-dark px-2 py-0.5 text-[10px] font-mono text-brand-green">APIs</span>
                  <span className="rounded bg-surface-dark px-2 py-0.5 text-[10px] font-mono text-text-inverse-secondary">Web Services</span>
                  <span className="rounded bg-surface-dark px-2 py-0.5 text-[10px] font-mono text-text-inverse-secondary">Integraciones</span>
                </div>
              </div>
            </div>

            {/* Pipeline Arrow 2 */}
            <div className="hidden lg:flex lg:col-span-1 justify-center text-brand-green font-mono text-body">
              →
            </div>

            {/* Step 3: Output (Enterprise Destination) */}
            <div className="lg:col-span-3 space-y-2">
              <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-5 space-y-3">
                <span className="text-caption font-mono text-brand-green">03 · DESTINO</span>
                <h4 className="text-small font-bold text-text-inverse">Sistemas Empresariales</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-text-inverse-secondary">
                  <span className="rounded bg-surface-dark px-2 py-1 border border-border-dark text-center">ERP</span>
                  <span className="rounded bg-surface-dark px-2 py-1 border border-border-dark text-center">TMS</span>
                  <span className="rounded bg-surface-dark px-2 py-1 border border-border-dark text-center">CRM</span>
                  <span className="rounded bg-surface-dark px-2 py-1 border border-border-dark text-center">Power BI</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {techCapabilities.map((cap) => (
            <div
              key={cap.title}
              className="rounded-xl border border-border-dark bg-surface-dark p-6 sm:p-7 space-y-4"
            >
              <h3 className="text-h3 font-bold text-text-inverse">
                {cap.title}
              </h3>
              <p className="text-small text-text-inverse-secondary leading-relaxed">
                {cap.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-border-dark/60">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-surface-dark-secondary px-2.5 py-1 text-caption font-mono text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <Link href="/soluciones/tecnologia">
            <Button variant="primary" size="large" className="w-full sm:w-auto">
              Explorar soluciones de tecnología
            </Button>
          </Link>
          <Link href="/solicitar-demo">
            <Button variant="dark" size="large" className="w-full sm:w-auto">
              Cuéntanos qué necesitas integrar
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsTechnology;
