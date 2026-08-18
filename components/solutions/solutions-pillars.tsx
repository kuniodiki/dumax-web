import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const pillarsData = [
  {
    id: "seguridad",
    tag: "01 · PROTECCIÓN",
    title: "Seguridad",
    description: "Protege vehículos, carga y operadores mediante monitoreo, alertas, telemetría y tecnologías orientadas a la prevención y reacción.",
    features: [
      "Monitoreo GPS en tiempo real",
      "Seguridad y custodia de carga",
      "Seguridad y asistencia al operador",
      "Control y detección de combustible",
    ],
    href: "/soluciones/seguridad",
    cta: "Explorar Seguridad",
    featured: false,
  },
  {
    id: "eficiencia",
    tag: "02 · OPTIMIZACIÓN",
    title: "Eficiencia",
    description: "Convierte los datos de tu flota en información útil para reducir tiempos improductivos, controlar costos y aprovechar mejor cada activo.",
    features: [
      "Ecodriving y hábitos de manejo",
      "Mantenimiento preventivo de flota",
      "Logística y planeación de rutas",
      "Transporte de personal y costos operativos",
    ],
    href: "/soluciones/eficiencia",
    cta: "Explorar Eficiencia",
    featured: false,
  },
  {
    id: "tecnologia",
    tag: "03 · INTEGRACIÓN & DATOS",
    title: "Tecnología",
    description: "Conecta los datos de tu operación con tus sistemas, automatiza procesos y desarrolla soluciones adaptadas a tus necesidades.",
    features: [
      "Integraciones con ERP / CRM / TMS",
      "APIs y Web Services bidireccionales",
      "Desarrollo a la medida de procesos",
      "Reportes y tableros personalizados",
    ],
    href: "/soluciones/tecnologia",
    cta: "Explorar Tecnología",
    featured: true, // Visual emphasis
  },
  {
    id: "cumplimiento",
    tag: "04 · TRAZABILIDAD",
    title: "Cumplimiento",
    description: "Organiza información, evidencia y trazabilidad para apoyar los requerimientos operativos y regulatorios aplicables a tu actividad.",
    features: [
      "Registros e historial de recorridos",
      "Evidencia de eventos y entregas",
      "Inspecciones y listas de verificación",
      "Documentación auditable de la operación",
    ],
    href: "/soluciones/cumplimiento",
    cta: "Explorar Cumplimiento",
    featured: false,
  },
];

export function SolutionsPillars() {
  return (
    <Section id="pilares" className="border-b border-border-light bg-bg-muted scroll-mt-20">
      <Container>
        <SectionHeader
          eyebrow="CUATRO PILARES ESTRATÉGICOS"
          title="¿Qué necesitas resolver?"
          description="Explora nuestras soluciones según el objetivo de tu operación."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillarsData.map((pillar) => (
            <div
              key={pillar.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-7 sm:p-8 transition-all duration-200 ${
                pillar.featured
                  ? "border-brand-green/60 bg-surface-dark text-text-inverse shadow-xl ring-1 ring-brand-green/30"
                  : "border-border-light bg-surface-light text-text-primary shadow-sm hover:border-brand-green/40 hover:shadow-md"
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-caption font-mono font-bold tracking-wider ${
                      pillar.featured ? "text-brand-green" : "text-text-muted"
                    }`}
                  >
                    {pillar.tag}
                  </span>
                  {pillar.featured && (
                    <span className="rounded bg-brand-green/10 border border-brand-green/30 px-2 py-0.5 text-[11px] font-semibold text-brand-green">
                      Alto Impacto
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h3
                    className={`text-h2 font-bold tracking-tight ${
                      pillar.featured ? "text-text-inverse" : "text-text-primary"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`text-body leading-relaxed ${
                      pillar.featured ? "text-text-inverse-secondary" : "text-text-secondary"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-2">
                  <span
                    className={`text-caption font-bold uppercase tracking-wider block mb-3 ${
                      pillar.featured ? "text-brand-green" : "text-text-muted"
                    }`}
                  >
                    Capacidades destacadas
                  </span>
                  <ul className="space-y-2.5">
                    {pillar.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-small">
                        <span
                          className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                            pillar.featured ? "bg-brand-green" : "bg-text-muted"
                          }`}
                        />
                        <span className={pillar.featured ? "text-text-inverse" : "text-text-primary"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className={`pt-6 mt-8 border-t ${
                  pillar.featured ? "border-border-dark" : "border-border-light"
                }`}
              >
                <Link
                  href={pillar.href}
                  className={`inline-flex items-center gap-2 text-body font-bold transition-colors group ${
                    pillar.featured
                      ? "text-brand-green hover:text-brand-green/80"
                      : "text-text-primary hover:text-brand-green"
                  }`}
                >
                  <span>{pillar.cta}</span>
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

export default SolutionsPillars;
