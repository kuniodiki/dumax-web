import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

export function SolutionsEfficiency() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="PILAR DE EFICIENCIA OPERATIVA"
            title="De saber dónde están tus unidades a entender cómo están operando."
            description="Utiliza información de rutas, conducción, mantenimiento, costos y productividad para detectar oportunidades de mejora en la operación."
            alignment="left"
            theme="light"
            className="max-w-2xl"
          />
          <Link href="/soluciones/eficiencia" className="shrink-0">
            <Button variant="secondary" size="default" className="w-full sm:w-auto">
              Explorar soluciones de eficiencia →
            </Button>
          </Link>
        </div>

        {/* Bento Grid with Hierarchical Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 (Wide Feature): Ecodriving */}
          <div className="lg:col-span-2 rounded-2xl border border-border-light bg-bg-muted p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/40 transition-colors">
            <div className="space-y-3">
              <span className="text-eyebrow font-mono font-bold text-brand-green">
                HÁBITOS DE CONDUCCIÓN
              </span>
              <h3 className="text-h3 font-bold text-text-primary">
                Ecodriving y control de hábitos de manejo
              </h3>
              <p className="text-body text-text-secondary leading-relaxed max-w-xl">
                Monitorea aceleraciones bruscas, frenadas intempestivas, giros agresivos y tiempos en ralentí para apoyar hábitos de conducción más eficientes y seguros.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-border-light text-small">
              <div className="bg-surface-light p-3 rounded-lg border border-border-light">
                <span className="text-caption text-text-muted block">Parámetro</span>
                <span className="font-bold text-text-primary">Evaluación Conductor</span>
              </div>
              <div className="bg-surface-light p-3 rounded-lg border border-border-light">
                <span className="text-caption text-text-muted block">Variable</span>
                <span className="font-bold text-text-primary">Tiempo en Ralentí</span>
              </div>
              <div className="bg-surface-light p-3 rounded-lg border border-border-light col-span-2 sm:col-span-1">
                <span className="text-caption text-text-muted block">Objetivo</span>
                <span className="font-bold text-brand-green">Conducción Segura</span>
              </div>
            </div>
          </div>

          {/* Card 2: Mantenimiento Preventivo Fleetrun */}
          <div className="rounded-2xl border border-border-light bg-bg-muted p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/40 transition-colors">
            <div className="space-y-3">
              <span className="text-eyebrow font-mono font-bold text-brand-green">
                FLEETRUN
              </span>
              <h3 className="text-h3 font-bold text-text-primary">
                Mantenimiento preventivo
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                Control de servicios por kilometraje, horas de motor o intervalos de tiempo para llevar el historial y programación de mantenimiento de las unidades.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-border-light text-caption text-text-muted">
              Seguimiento programado de servicios de taller
            </div>
          </div>

          {/* Card 3: Logística y Rutas */}
          <div className="rounded-2xl border border-border-light bg-bg-muted p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/40 transition-colors">
            <div className="space-y-3">
              <span className="text-eyebrow font-mono font-bold text-brand-green">
                LOGISTICS
              </span>
              <h3 className="text-h3 font-bold text-text-primary">
                Logística y distribución
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                Planeación de pedidos, ordenamiento de secuencias de entrega y seguimiento al cumplimiento del itinerario previsto.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-border-light text-caption text-text-muted">
              Trazabilidad y seguimiento de entregas
            </div>
          </div>

          {/* Card 4: Transporte de Personal Nimbus */}
          <div className="rounded-2xl border border-border-light bg-bg-muted p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/40 transition-colors">
            <div className="space-y-3">
              <span className="text-eyebrow font-mono font-bold text-brand-green">
                NIMBUS
              </span>
              <h3 className="text-h3 font-bold text-text-primary">
                Transporte de personal
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                Seguimiento de rutas de transporte corporativo, paradas establecidas, horarios de abordaje y control de frecuencias de paso.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-border-light text-caption text-text-muted">
              Control de horarios y cumplimiento de paradas
            </div>
          </div>

          {/* Card 5: Costos & Eficiencia de Flota */}
          <div className="rounded-2xl border border-border-light bg-bg-muted p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/40 transition-colors">
            <div className="space-y-3">
              <span className="text-eyebrow font-mono font-bold text-brand-green">
                INDICADORES
              </span>
              <h3 className="text-h3 font-bold text-text-primary">
                Costos y utilización de flota
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                Métricas de costo por kilómetro recorrido, horas efectivas de trabajo vs tiempo detenido y disponibilidad real del parque vehicular.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-border-light text-caption text-text-muted">
              Visibilidad financiera y aprovechamiento de activos
            </div>
          </div>

          {/* Card 6 (Specialized Modules): Inspecciones & Agricultura */}
          <div className="lg:col-span-3 rounded-2xl border border-border-light bg-surface-secondary p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-caption font-mono font-bold text-text-muted">
                MÓDULOS ESPECIALIZADOS
              </span>
              <h4 className="text-body font-bold text-text-primary">
                Formularios e inspecciones digitales + Agricultura de precisión (Hecterra)
              </h4>
              <p className="text-small text-text-secondary">
                Checklists de pre-viaje para operadores y control de hectáreas trabajadas para maquinaria pesada y agro.
              </p>
            </div>
            <Link href="/soluciones/eficiencia" className="shrink-0">
              <span className="text-small font-bold text-brand-green hover:underline">
                Conocer todos los módulos →
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsEfficiency;
