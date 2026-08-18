import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const problems = [
  {
    category: "Ubicación",
    problem: "No sabes dónde están tus unidades",
    solution: "Consulta ubicación, movimiento y estatus en tiempo real para mantener visibilidad sobre la operación.",
  },
  {
    category: "Rutas y Geocercas",
    problem: "Tienes desvíos o movimientos no autorizados",
    solution: "Configura geocercas, reglas y alertas para detectar comportamientos fuera de la operación esperada.",
  },
  {
    category: "Combustible",
    problem: "Tienes pérdidas de combustible",
    solution: "Analiza niveles, cargas, descargas, consumo y rendimiento mediante sensores y telemetría.",
  },
  {
    category: "Seguridad de Operadores",
    problem: "Necesitas mejorar la seguridad de tus operadores",
    solution: "Utiliza información de conducción y herramientas de videotelemetría para identificar eventos relevantes.",
  },
  {
    category: "Productividad",
    problem: "Tus unidades tienen tiempos muertos",
    solution: "Identifica ralentí, inactividad y patrones de utilización para encontrar oportunidades de mejora.",
  },
  {
    category: "Mantenimiento",
    problem: "Tus mantenimientos se realizan tarde",
    solution: "Gestiona servicios preventivos utilizando kilometraje, horas de motor y registros de mantenimiento.",
  },
];

export function HomeProblems() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="CONTROL OPERATIVO"
          title="Convierte los datos de tu flota en decisiones."
          description="Tu operación genera miles de datos todos los días. DUMAX los estructura para que puedas actuar a tiempo y evitar pérdidas."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((item) => (
            <div
              key={item.problem}
              className="rounded-xl border border-border-light bg-surface-light p-6 space-y-3 transition-colors hover:border-brand-green/40"
            >
              <span className="text-eyebrow text-text-muted font-medium block">
                {item.category}
              </span>
              <h3 className="text-h4 font-bold text-text-primary">
                {item.problem}
              </h3>
              <p className="text-small text-text-secondary leading-relaxed pt-1">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default HomeProblems;
