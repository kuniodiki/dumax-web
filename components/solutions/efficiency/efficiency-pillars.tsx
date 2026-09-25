import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

export function EfficiencyPillars() {
  return (
    <Section id="soluciones-eficiencia" className="border-b border-border-light bg-surface-secondary scroll-mt-20">
      <Container>
        <SectionHeader
          eyebrow="SOLUCIONES DE EFICIENCIA"
          title="Herramientas para entender mejor cómo trabaja tu flota."
          description="Estructura los datos de conducción, rutas, mantenimiento, costos y utilización para identificar oportunidades de mejora operativa."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        {/* Bento Grid Editorial Composition */}
        <div className="space-y-6">
          {/* Row 1: Ecodriving (2 cols) + Gestión de mantenimiento (1 col) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Ecodriving - Featured Wide Card */}
            <div className="lg:col-span-8 rounded-2xl border border-border-light bg-surface-light p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider">
                    HÁBITOS OPERATIVOS
                  </span>
                  <span className="text-[11px] font-medium text-text-muted rounded bg-surface-secondary px-2.5 py-1 border border-border-light">
                    Eventos y patrones de conducción
                  </span>
                </div>
                <h3 className="text-h3 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Ecodriving
                </h3>
                <p className="text-body text-text-secondary leading-relaxed max-w-2xl">
                  Da seguimiento a determinados eventos de conducción para analizar hábitos y comportamiento operativo durante los recorridos de la flota.
                </p>

                {/* Capabilities Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  {[
                    "Eventos de conducción",
                    "Historial por recorrido",
                    "Comparación de desempeño",
                    "Información por operador",
                  ].map((cap) => (
                    <div
                      key={cap}
                      className="rounded-lg border border-border-light bg-bg-muted/60 p-2.5 text-center"
                    >
                      <span className="text-caption font-medium text-text-primary block">
                        {cap}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">
                  Seguimiento de patrones y hábitos al volante
                </span>
                <Link
                  href="/soluciones/eficiencia/ecodriving"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer solución</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Gestión de mantenimiento */}
            <div className="lg:col-span-4 rounded-2xl border border-border-light bg-surface-light p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider">
                    GESTIÓN DE UNIDADES
                  </span>
                  <span className="text-[11px] font-medium text-text-muted rounded bg-surface-secondary px-2 py-0.5 border border-border-light">
                    Servicios de taller
                  </span>
                </div>
                <h3 className="text-h3 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Gestión de mantenimiento
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Organiza servicios, historial y seguimiento de mantenimiento según la información disponible de cada unidad.
                </p>

                <div className="space-y-1.5 pt-2">
                  {[
                    "Servicios programados",
                    "Historial de mantenimiento",
                    "Kilometraje u horas disponibles",
                    "Seguimiento de costos registrados",
                  ].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">
                  Seguimiento de servicios e historial
                </span>
                <Link
                  href="/soluciones/eficiencia/mantenimiento"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Row 2: Logística + Transporte de personal + Costos (3 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Logística y entregas */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  DISTRIBUCIÓN
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Logística y entregas
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Organiza pedidos, recorridos y estados de entrega para dar mayor estructura a la operación de reparto.
                </p>

                <div className="space-y-1.5 pt-2">
                  {["Pedidos", "Rutas", "Estados de entrega", "Evidencia disponible"].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">Despacho y pedidos</span>
                <Link
                  href="/soluciones/eficiencia/logistica-entregas"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Transporte de personal */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  RUTAS CORPORATIVAS
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Transporte de personal
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Da seguimiento a rutas, horarios y paradas en operaciones de transporte con recorridos definidos.
                </p>

                <div className="space-y-1.5 pt-2">
                  {["Rutas", "Paradas", "Horarios", "Seguimiento de unidades"].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">Rutas, paradas y horarios</span>
                <Link
                  href="/soluciones/eficiencia/transporte-personal"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Costos de operación */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  CONTROL FINANCIERO
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Costos de operación
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Centraliza información de gastos y relaciónala con unidades y recorridos para facilitar el análisis operativo.
                </p>

                <div className="space-y-1.5 pt-2">
                  {["Gastos registrados", "Costos por unidad", "Historial financiero operativo", "Reportes"].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">Gastos y métricas de unidad</span>
                <Link
                  href="/soluciones/eficiencia/costos-operacion"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Row 3: Eficiencia de flota + Formularios + Agricultura (3 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Eficiencia de flota */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  UTILIZACIÓN
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Eficiencia de flota
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Analiza uso de unidades, tiempos de operación e inactividad para obtener mayor contexto sobre la utilización de los activos.
                </p>

                <div className="space-y-1.5 pt-2">
                  {["Movimiento", "Ralentí", "Tiempo de actividad", "Comparación entre unidades"].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">Tiempos y ralentí</span>
                <Link
                  href="/soluciones/eficiencia/eficiencia-flota"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Formularios e inspecciones */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  DIGITALIZACIÓN EN CAMPO
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Formularios e inspecciones
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Digitaliza checklists y registros operativos para mantener información estructurada y disponible en campo.
                </p>

                <div className="space-y-1.5 pt-2">
                  {["Formularios", "Checklists", "Evidencia", "Historial"].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">Checklists pre-viaje</span>
                <Link
                  href="/soluciones/eficiencia/formularios-inspecciones"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Gestión agrícola */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group">
              <div className="space-y-3">
                <span className="text-caption font-mono font-bold text-brand-green uppercase tracking-wider block">
                  AGRO Y MAQUINARIA
                </span>
                <h3 className="text-h4 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  Gestión agrícola
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  Da seguimiento a trabajos de campo, áreas y operaciones agrícolas mediante información registrada durante la actividad.
                </p>

                <div className="space-y-1.5 pt-2">
                  {["Campos y zonas", "Operaciones", "Historial", "Reportes"].map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-caption text-text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border-light flex items-center justify-between">
                <span className="text-caption text-text-muted">Campos, zonas y operaciones agrícolas</span>
                <Link
                  href="/soluciones/eficiencia/gestion-agricola"
                  className="text-small font-bold text-brand-green hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  <span>Conocer</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default EfficiencyPillars;
