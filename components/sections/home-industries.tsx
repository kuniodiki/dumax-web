import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const industries = [
  {
    title: "Transporte y logística",
    desc: "Monitoreo de tractocamiones, cajas secas, remolques y seguridad patrimonial en carretera.",
    href: "/industrias/transporte-logistica",
  },
  {
    title: "Cadena de frío",
    desc: "Telemetría de temperatura en tiempo real, alertas de variación y trazabilidad térmica continua.",
    href: "/industrias/cadena-frio",
  },
  {
    title: "Distribución",
    desc: "Optimización de rutas de entrega, control de tiempos en ruta y confirmación de arribos a clientes.",
    href: "/industrias/distribucion",
  },
  {
    title: "Construcción",
    desc: "Control de horas de motor, supervisión en obra, prevención de robo y mantenimiento de maquinaria.",
    href: "/industrias/construccion",
  },
  {
    title: "Agricultura",
    desc: "Monitoreo de tractores e implementos, trazabilidad de labores en campo y control de combustible.",
    href: "/industrias/agricultura",
  },
  {
    title: "Transporte de personal",
    desc: "Control de rutas, cumplimiento de paradas, horarios de servicio y seguridad de pasajeros.",
    href: "/industrias/transporte-personal",
  },
];

export function HomeIndustries() {
  return (
    <Section className="border-b border-border-light bg-bg-muted">
      <Container>
        <SectionHeader
          eyebrow="INDUSTRIAS"
          title="Tecnología adaptable a cada operación."
          description="Diseñamos soluciones considerando las particularidades operativas, requerimientos técnicos y desafíos específicos de cada sector."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-xl border border-border-light bg-surface-light p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-green/50 hover:shadow-md"
            >
              <div className="space-y-3">
                <h3 className="text-h4 font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-border-light mt-6">
                <Link
                  href={item.href}
                  className="text-small font-medium text-text-primary hover:text-brand-green transition-colors inline-flex items-center gap-1.5 focus-visible:outline-none"
                >
                  <span>Explorar industria</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default HomeIndustries;
