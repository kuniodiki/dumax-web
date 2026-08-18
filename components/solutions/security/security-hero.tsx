import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function SecurityHero() {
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
                SEGURIDAD OPERATIVA
              </span>
              <h1 className="text-display sm:text-display-xl font-black tracking-tight text-text-inverse max-w-2xl">
                Visibilidad y tecnología para proteger lo que mueve tu operación.
              </h1>
              <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary max-w-xl leading-relaxed">
                Integramos monitoreo, telemetría, sensores y herramientas de seguimiento para fortalecer el control sobre vehículos, carga y operadores.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a href="#soluciones-seguridad">
                <Button variant="primary" size="large" className="w-full sm:w-auto">
                  Explorar soluciones de seguridad
                </Button>
              </a>
              <Link href="/solicitar-demo">
                <Button variant="dark" size="large" className="w-full sm:w-auto">
                  Hablar con un especialista
                </Button>
              </Link>
            </div>

            {/* Quick scope tags */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-dark max-w-lg">
              {["Vehículos", "Carga & Remolques", "Operadores", "Combustible"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border-dark bg-surface-dark px-3 py-1.5 text-caption font-medium text-text-inverse-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Conceptual Security Vector Visual */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-7 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-border-dark pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-green" />
                  <span className="text-small font-bold text-text-inverse tracking-wide">
                    Enfoque Integral de Seguridad
                  </span>
                </div>
                <span className="rounded bg-surface-dark-secondary px-2 py-0.5 text-[10px] font-mono text-brand-green border border-brand-green/20">
                  DUMAX
                </span>
              </div>

              {/* 4 Core Dimensions */}
              <div className="grid grid-cols-2 gap-3 text-small">
                <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-3.5 space-y-1">
                  <span className="text-caption font-mono text-brand-green block">01 · ACTIVO</span>
                  <span className="text-text-inverse font-medium block">Vehículos</span>
                  <span className="text-[11px] text-text-inverse-secondary leading-tight block">Ubicación y recorridos</span>
                </div>
                <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-3.5 space-y-1">
                  <span className="text-caption font-mono text-brand-green block">02 · CUSTODIA</span>
                  <span className="text-text-inverse font-medium block">Carga</span>
                  <span className="text-[11px] text-text-inverse-secondary leading-tight block">Remolques y apertura</span>
                </div>
                <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-3.5 space-y-1">
                  <span className="text-caption font-mono text-brand-green block">03 · FACTOR HUMANO</span>
                  <span className="text-text-inverse font-medium block">Operadores</span>
                  <span className="text-[11px] text-text-inverse-secondary leading-tight block">Eventos de conducción</span>
                </div>
                <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-3.5 space-y-1">
                  <span className="text-caption font-mono text-brand-green block">04 · INSUMO CLAVE</span>
                  <span className="text-text-inverse font-medium block">Combustible</span>
                  <span className="text-[11px] text-text-inverse-secondary leading-tight block">Nivel y variaciones</span>
                </div>
              </div>

              {/* Conceptual Arrow Down to DUMAX Platform */}
              <div className="rounded-xl border border-brand-green/40 bg-brand-charcoal p-4 text-center space-y-1.5">
                <span className="text-caption font-mono text-brand-green font-bold block">
                  SEGUIMIENTO & REGLAS OPERATIVAS
                </span>
                <p className="text-small text-text-inverse-secondary">
                  Telemetría, alertas y consulta centralizada en plataformas DUMAX.
                </p>
              </div>

              <div className="pt-1 flex items-center justify-between text-caption text-text-inverse-secondary">
                <span>Configuración por tipo de activo</span>
                <span className="text-brand-green">Seguimiento operativo</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default SecurityHero;
