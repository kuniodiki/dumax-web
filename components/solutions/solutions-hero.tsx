import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function SolutionsHero() {
  return (
    <Section className="relative overflow-hidden bg-bg-dark text-text-inverse pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 border-b border-border-dark">
      {/* Background Accent Grid / Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-dark-surface via-bg-dark to-bg-dark opacity-80 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <span className="text-eyebrow text-brand-green font-medium tracking-wider">
                SOLUCIONES DUMAX
              </span>
              <h1 className="text-display sm:text-display-xl font-black tracking-tight text-text-inverse max-w-2xl">
                Tecnología para proteger, controlar y optimizar tu operación.
              </h1>
              <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary max-w-xl leading-relaxed">
                Conectamos vehículos, operadores, carga, sensores y datos para resolver necesidades de seguridad, eficiencia, tecnología y control operativo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a href="#pilares">
                <Button variant="primary" size="large" className="w-full sm:w-auto">
                  Encontrar una solución
                </Button>
              </a>
              <Link href="/solicitar-demo">
                <Button variant="dark" size="large" className="w-full sm:w-auto">
                  Hablar con un especialista
                </Button>
              </Link>
            </div>

            {/* Pillar badges summary */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-dark max-w-lg">
              {["Seguridad", "Eficiencia", "Tecnología", "Cumplimiento"].map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-md border border-border-dark bg-surface-dark px-3 py-1.5 text-caption font-medium text-text-inverse-secondary"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Architectural Tech & Operational Stack Visual */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border-dark pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-green" />
                  <span className="text-small font-bold text-text-inverse tracking-wide">
                    Arquitectura Conceptual
                  </span>
                </div>
                <span className="rounded bg-surface-dark-secondary px-2 py-0.5 text-[10px] font-mono text-brand-green border border-brand-green/20">
                  DUMAX
                </span>
              </div>

              {/* Layer Stack */}
              <div className="space-y-2.5 text-small">
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">CAPA 04</span>
                    <span className="text-text-inverse font-medium block">Integraciones empresariales</span>
                    <span className="text-caption text-text-inverse-secondary">ERP · CRM · TMS · APIs · Web Services</span>
                  </div>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">CAPA 03</span>
                    <span className="text-text-inverse font-medium block">Plataformas y herramientas</span>
                    <span className="text-caption text-text-inverse-secondary">Monitoreo · Alertas · Rutas · Reportes</span>
                  </div>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">CAPA 02</span>
                    <span className="text-text-inverse font-medium block">Telemetría y datos</span>
                    <span className="text-caption text-text-inverse-secondary">Seguimiento · Eventos · Información operativa</span>
                  </div>
                </div>

                <div className="rounded-lg border border-brand-green/30 bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">CAPA 01</span>
                    <span className="text-text-inverse font-medium block">Dispositivos y sensores</span>
                    <span className="text-caption text-text-inverse-secondary">GPS · Nivel · Video · Periféricos</span>
                  </div>
                  <div className="flex -space-x-2 overflow-hidden">
                    <div className="relative h-7 w-7 rounded-full bg-surface-dark border border-border-dark overflow-hidden flex items-center justify-center p-0.5">
                      <Image src="/devices/ECO5LITE.jpg" alt="ECO5" width={24} height={24} className="object-contain" />
                    </div>
                    <div className="relative h-7 w-7 rounded-full bg-surface-dark border border-border-dark overflow-hidden flex items-center justify-center p-0.5">
                      <Image src="/devices/GV310LAU.webp" alt="GV310" width={24} height={24} className="object-contain" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-caption text-text-inverse-secondary">
                <span>Solución modular y escalable</span>
                <span className="text-brand-green">Adaptable a requerimientos operativos</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsHero;
