import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function FuelHero() {
  return (
    <Section className="relative overflow-hidden bg-bg-dark text-text-inverse pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 border-b border-border-dark">
      {/* Background Accent Grid / Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-dark-surface via-bg-dark to-bg-dark opacity-80 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-caption text-text-inverse-secondary">
            <li>
              <Link href="/soluciones" className="hover:text-brand-green transition-colors">
                Soluciones
              </Link>
            </li>
            <li className="text-text-muted">/</li>
            <li>
              <Link href="/soluciones/seguridad" className="hover:text-brand-green transition-colors">
                Seguridad
              </Link>
            </li>
            <li className="text-text-muted">/</li>
            <li className="text-brand-green font-medium" aria-current="page">
              Control de combustible
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <span className="text-eyebrow text-brand-green font-medium tracking-wider">
                CONTROL DE COMBUSTIBLE
              </span>
              <h1 className="text-display sm:text-display-xl font-black tracking-tight text-text-inverse max-w-2xl">
                Convierte el nivel de combustible en información operativa.
              </h1>
              <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary max-w-xl leading-relaxed">
                Integra sensores y telemetría para dar seguimiento a niveles, cargas, descargas y variaciones relevantes durante la operación.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/solicitar-demo">
                <Button variant="primary" size="large" className="w-full sm:w-auto">
                  Solicitar una demostración
                </Button>
              </Link>
              <Link href="/solicitar-demo">
                <Button variant="dark" size="large" className="w-full sm:w-auto">
                  Hablar con un especialista
                </Button>
              </Link>
            </div>

            {/* Scope features pills */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-dark max-w-lg">
              {[
                "Nivel de combustible",
                "Cargas y descargas",
                "Variaciones en ruta",
                "Sensores compatibles",
                "Historial operativo",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border-dark bg-surface-dark px-3 py-1.5 text-caption font-medium text-text-inverse-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Conceptual Telematics & Fuel Tracking Visual */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border-dark pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-green" />
                  <span className="text-small font-bold text-text-inverse tracking-wide">
                    Flujo de Seguimiento de Combustible
                  </span>
                </div>
                <span className="rounded bg-surface-dark-secondary px-2 py-0.5 text-[10px] font-mono text-brand-green border border-brand-green/20">
                  DUMAX
                </span>
              </div>

              {/* 4 Pipeline Stages */}
              <div className="space-y-2.5 text-small">
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">01 · ORIGEN</span>
                    <span className="text-text-inverse font-medium block">Tanque / Unidad</span>
                    <span className="text-[11px] text-text-inverse-secondary">Sensor y dispositivo telemático según configuración</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">CAPTURA</span>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">02 · VARIABLES</span>
                    <span className="text-text-inverse font-medium block">Nivel · Carga · Descarga · Variación</span>
                    <span className="text-[11px] text-text-inverse-secondary">Registro de información disponible durante la ruta</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">DATOS</span>
                </div>

                <div className="rounded-lg border border-brand-green/30 bg-surface-dark-secondary p-3 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">03 · GESTIÓN</span>
                    <span className="text-text-inverse font-medium block">Herramientas DUMAX</span>
                    <span className="text-[11px] text-text-inverse-secondary">Consolidación de lecturas, reglas y eventos</span>
                  </div>
                  <span className="text-eyebrow font-mono text-brand-green">CENTRAL</span>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-caption font-mono text-brand-green block">04 · APLICACIÓN</span>
                    <span className="text-text-inverse font-medium block">Seguimiento Operativo</span>
                    <span className="text-[11px] text-text-inverse-secondary">Decisiones de control y supervisión del cliente</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">ACCIÓN</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-caption text-text-inverse-secondary border-t border-border-dark/60">
                <span>Visualización conceptual</span>
                <span className="text-brand-green">Control de combustible</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default FuelHero;
