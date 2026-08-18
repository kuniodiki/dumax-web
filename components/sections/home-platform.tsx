import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

export function HomePlatform() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="VISIBILIDAD OPERATIVA"
            title="Toda tu operación en una sola vista."
            description="Centraliza información de vehículos, rutas, alertas, mantenimiento, combustible y desempeño para tomar decisiones con mayor contexto."
            alignment="left"
            theme="dark"
          />
          <Link href="/solicitar-demo">
            <Button variant="primary" size="default" className="shrink-0">
              Solicitar demostración
            </Button>
          </Link>
        </div>

        {/* Dashboard Mockup Container */}
        <div className="rounded-2xl border border-border-dark bg-surface-dark p-4 sm:p-7 shadow-2xl space-y-6">
          {/* Top Bar of Mockup */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-4">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-brand-green" />
              <span className="text-body font-bold text-text-inverse">
                Consola Central DUMAX
              </span>
              <span className="text-label text-text-muted hidden sm:inline">
                · Sistema de Telemetría Activo
              </span>
            </div>
            <div className="flex items-center gap-2 text-small text-text-inverse-secondary">
              <span className="rounded bg-surface-dark-secondary px-2.5 py-1 text-[12px] border border-border-dark">
                128 Unidades conectadas
              </span>
              <span className="rounded bg-brand-green/15 text-brand-green px-2.5 py-1 text-[12px] border border-brand-green/20">
                0 alertas críticas
              </span>
            </div>
          </div>

          {/* Key Metrics Grid in Dashboard */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-4 space-y-1">
              <span className="text-label text-text-inverse-secondary block">
                Unidades en Ruta
              </span>
              <span className="text-h3 font-bold text-brand-green">114</span>
              <span className="text-[12px] text-text-muted block">
                89% de disponibilidad
              </span>
            </div>
            <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-4 space-y-1">
              <span className="text-label text-text-inverse-secondary block">
                Unidades en CEDIS
              </span>
              <span className="text-h3 font-bold text-text-inverse">14</span>
              <span className="text-[12px] text-text-muted block">
                Mantenimiento o carga
              </span>
            </div>
            <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-4 space-y-1">
              <span className="text-label text-text-inverse-secondary block">
                Rendimiento Flota
              </span>
              <span className="text-h3 font-bold text-brand-green">3.8 km/L</span>
              <span className="text-[12px] text-text-muted block">
                Consumo promedio diesel
              </span>
            </div>
            <div className="rounded-xl border border-border-dark bg-surface-dark-secondary p-4 space-y-1">
              <span className="text-label text-text-inverse-secondary block">
                Alertas Atendidas
              </span>
              <span className="text-h3 font-bold text-text-inverse">100%</span>
              <span className="text-[12px] text-text-muted block">
                Respuesta operativa
              </span>
            </div>
          </div>

          {/* Operational Units Table Mockup */}
          <div className="rounded-xl border border-border-dark bg-surface-dark-secondary overflow-hidden">
            <div className="px-5 py-3 border-b border-border-dark bg-brand-black/40 flex items-center justify-between text-label text-text-muted">
              <span>UNIDAD / OPERADOR</span>
              <span className="hidden sm:inline">UBICACIÓN / RUTA</span>
              <span>VELOCIDAD</span>
              <span>COMBUSTIBLE</span>
              <span>ESTATUS</span>
            </div>

            <div className="divide-y divide-border-dark text-small">
              {/* Row 1 */}
              <div className="px-5 py-3.5 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="space-y-0.5">
                  <span className="font-bold text-text-inverse block">T-042 (Kenworth)</span>
                  <span className="text-[12px] text-text-muted">Op. M. Sánchez</span>
                </div>
                <span className="text-text-inverse-secondary hidden sm:inline">Autopista 57D Km 142</span>
                <span className="text-text-inverse">78 km/h</span>
                <span className="text-text-inverse">88%</span>
                <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium bg-brand-green/15 text-brand-green">
                  Normal
                </span>
              </div>

              {/* Row 2 */}
              <div className="px-5 py-3.5 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="space-y-0.5">
                  <span className="font-bold text-text-inverse block">T-019 (Freightliner)</span>
                  <span className="text-[12px] text-text-muted">Op. R. Morales</span>
                </div>
                <span className="text-text-inverse-secondary hidden sm:inline">Libramiento Noreste</span>
                <span className="text-text-inverse">64 km/h</span>
                <span className="text-text-inverse">72%</span>
                <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium bg-brand-green/15 text-brand-green">
                  Normal
                </span>
              </div>

              {/* Row 3 */}
              <div className="px-5 py-3.5 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div className="space-y-0.5">
                  <span className="font-bold text-text-inverse block">R-104 (Termoking)</span>
                  <span className="text-[12px] text-text-muted">Op. J. Garza</span>
                </div>
                <span className="text-text-inverse-secondary hidden sm:inline">CEDIS San Luis</span>
                <span className="text-text-inverse">0 km/h</span>
                <span className="text-text-inverse">95%</span>
                <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium bg-white/10 text-text-inverse-secondary">
                  En rampa (-20°C)
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default HomePlatform;
