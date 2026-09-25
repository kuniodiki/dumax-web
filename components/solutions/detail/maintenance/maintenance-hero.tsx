import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function MaintenanceHero() {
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
              <Link href="/soluciones/eficiencia" className="hover:text-brand-green transition-colors">
                Eficiencia
              </Link>
            </li>
            <li className="text-text-muted">/</li>
            <li className="text-brand-green font-medium" aria-current="page">
              Gestión de mantenimiento
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <span className="text-eyebrow text-brand-green font-medium tracking-wider">
                GESTIÓN DE MANTENIMIENTO
              </span>
              <h1 className="text-display sm:text-display-xl font-black tracking-tight text-text-inverse max-w-2xl">
                Organiza el mantenimiento de tu flota con mayor control.
              </h1>
              <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary max-w-xl leading-relaxed">
                Centraliza servicios, historial y próximas intervenciones para dar seguimiento al mantenimiento de tus unidades desde una operación más ordenada.
              </p>
            </div>

            {/* CTAs */}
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

            {/* Discreet Availability Note */}
            <div className="pt-1">
              <p className="text-caption text-text-muted italic">
                Disponibilidad según plan, hardware y configuración del proyecto.
              </p>
            </div>

            {/* Scope Feature Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border-dark max-w-lg">
              {[
                "Programación de servicios",
                "Historial por unidad",
                "Kilometraje y fechas",
                "Control operativo",
                "Seguimiento centralizado",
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

          {/* Right Column: Conceptual Pipeline Visual */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl border border-border-dark bg-surface-dark p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-border-dark pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-green" />
                  <span className="text-small font-bold text-text-inverse tracking-wide">
                    Flujo de Control de Mantenimiento
                  </span>
                </div>
                <span className="rounded bg-surface-dark-secondary px-2 py-0.5 text-[10px] font-mono text-brand-green border border-brand-green/20">
                  DUMAX
                </span>
              </div>

              {/* Pipeline Stages */}
              <div className="space-y-2 text-small">
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-2.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-mono text-brand-green block">01 · ACTIVO</span>
                    <span className="text-text-inverse font-medium block">Unidad</span>
                    <span className="text-[11px] text-text-inverse-secondary">Vehículo, tracto o remolque en operación</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">ORIGEN</span>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-2.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-mono text-brand-green block">02 · PARÁMETROS</span>
                    <span className="text-text-inverse font-medium block">Kilometraje / tiempo</span>
                    <span className="text-[11px] text-text-inverse-secondary">Lectura de odómetro, horas o intervalos de fecha</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">DATOS</span>
                </div>

                <div className="rounded-lg border border-brand-green/30 bg-surface-dark-secondary p-2.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-mono text-brand-green block">03 · PLANIFICACIÓN</span>
                    <span className="text-text-inverse font-medium block">Servicio programado</span>
                    <span className="text-[11px] text-text-inverse-secondary">Definición de tareas, avisos e intervenciones</span>
                  </div>
                  <span className="text-eyebrow font-mono text-brand-green">AGENDA</span>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-2.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-mono text-brand-green block">04 · REGISTRO</span>
                    <span className="text-text-inverse font-medium block">Historial</span>
                    <span className="text-[11px] text-text-inverse-secondary">Bitácora de atenciones y servicios completados</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">ARCHIVO</span>
                </div>

                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-2.5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[11px] font-mono text-brand-green block">05 · CONTROL</span>
                    <span className="text-text-inverse font-medium block">Seguimiento</span>
                    <span className="text-[11px] text-text-inverse-secondary">Supervisión operativa y control de próximas fechas</span>
                  </div>
                  <span className="text-eyebrow font-mono text-text-muted">ACCIÓN</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-caption text-text-inverse-secondary border-t border-border-dark/60">
                <span>Visualización conceptual</span>
                <span className="text-brand-green">Gestión de unidades</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default MaintenanceHero;
