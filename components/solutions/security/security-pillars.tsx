import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const securityPillars = [
  {
    title: "Monitoreo GPS",
    slug: "/soluciones/seguridad/monitoreo-gps",
    description: "Consulta ubicación, recorridos, estados y eventos relevantes para dar seguimiento a la operación.",
    badge: "Visibilidad de Flota",
    features: [
      "Ubicación y recorridos",
      "Estados de unidad",
      "Geocercas de control",
      "Eventos y alertas configuradas",
      "Historial operativo",
    ],
  },
  {
    title: "Seguridad para carga",
    slug: "/soluciones/seguridad/seguridad-carga",
    description: "Integra tecnologías de seguimiento y sensores para fortalecer el control sobre cajas, remolques y carga.",
    badge: "Custodia de Activos",
    features: [
      "Seguimiento de activos y remolques",
      "Sensores de apertura compatibles",
      "Detección de movimiento no previsto",
      "Geocercas para rutas y patios",
      "Historial de recorridos",
    ],
  },
  {
    title: "Seguridad para operadores",
    slug: "/soluciones/seguridad/seguridad-operadores",
    description: "Combina telemetría y tecnologías de video compatibles para apoyar el seguimiento de eventos de conducción.",
    badge: "Seguimiento en Cabina",
    features: [
      "Seguimiento de hábitos de conducción",
      "Eventos en ruta",
      "Tecnologías de video compatibles",
      "Botón de emergencia según configuración",
      "Evidencia operativa cuando aplique",
    ],
  },
  {
    title: "Control de combustible",
    slug: "/soluciones/seguridad/control-combustible",
    description: "Integra sensores y telemetría para dar seguimiento a niveles, cargas, descargas y comportamiento del combustible.",
    badge: "Control de Insumo",
    features: [
      "Seguimiento de nivel de tanque",
      "Detección de cargas y descargas",
      "Variaciones relevantes en ruta",
      "Estimación de consumo operativo",
      "Reportes periódicos de seguimiento",
    ],
  },
];

export function SecurityPillars() {
  return (
    <Section id="soluciones-seguridad" className="border-b border-border-light bg-surface-secondary scroll-mt-16">
      <Container>
        <SectionHeader
          eyebrow="SOLUCIONES DE SEGURIDAD"
          title="Cuatro formas de fortalecer el control de tu operación."
          description="Herramientas modulares y combinables según el tipo de flota, nivel de riesgo y características de cada ruta."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16 max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {securityPillars.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border-light bg-surface-light p-7 sm:p-8 flex flex-col justify-between hover:border-brand-green/50 transition-all duration-200 shadow-sm group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-caption font-mono text-brand-green font-bold uppercase tracking-wider">
                    {item.badge}
                  </span>
                  <span className="text-caption text-text-muted">Módulo modular</span>
                </div>

                <h3 className="text-h3 font-bold text-text-primary group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>

                <p className="text-body text-text-secondary leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-4 border-t border-border-light/60 space-y-2">
                  <span className="text-caption font-bold text-text-primary uppercase tracking-wider block">
                    Capacidades incluidas:
                  </span>
                  <ul className="space-y-1.5 text-small text-text-secondary">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-green shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-light flex items-center justify-between">
                <Link
                  href={item.slug}
                  className="text-small font-bold text-brand-green group-hover:text-brand-green/80 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Explorar {item.title}</span>
                  <span className="transform transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default SecurityPillars;
