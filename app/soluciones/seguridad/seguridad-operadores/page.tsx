import type { Metadata } from "next";
import { OperatorsHero } from "@/components/solutions/detail/operators/operators-hero";
import { OperatorsChallenges } from "@/components/solutions/detail/operators/operators-challenges";
import { OperatorsCapabilities } from "@/components/solutions/detail/operators/operators-capabilities";
import { OperatorsHowItWorks } from "@/components/solutions/detail/operators/operators-how-it-works";
import { OperatorsVisualContext } from "@/components/solutions/detail/operators/operators-visual-context";
import { OperatorsApplications } from "@/components/solutions/detail/operators/operators-applications";
import { OperatorsHardware } from "@/components/solutions/detail/operators/operators-hardware";
import { OperatorsOnboarding } from "@/components/solutions/detail/operators/operators-onboarding";
import { OperatorsRelated } from "@/components/solutions/detail/operators/operators-related";
import { OperatorsSupport } from "@/components/solutions/detail/operators/operators-support";
import { OperatorsFinalCTA } from "@/components/solutions/detail/operators/operators-final-cta";

export const metadata: Metadata = {
  title: "Seguridad para operadores y flotas | DUMAX",
  description:
    "Conoce cómo DUMAX combina telemetría y tecnologías de video compatibles para apoyar el seguimiento de eventos de conducción y recorridos.",
  alternates: {
    canonical: "/soluciones/seguridad/seguridad-operadores",
  },
  openGraph: {
    title: "Seguridad para operadores y flotas | DUMAX",
    description:
      "Conoce cómo DUMAX combina telemetría y tecnologías de video compatibles para apoyar el seguimiento de eventos de conducción y recorridos.",
    url: "/soluciones/seguridad/seguridad-operadores",
    type: "website",
  },
};

export default function OperatorsSecurityPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) with Breadcrumb and Conceptual Pipeline Visual */}
      <OperatorsHero />

      {/* 2. El Reto Operativo (Light) */}
      <OperatorsChallenges />

      {/* 3. Capacidades Principales (Off-white) */}
      <OperatorsCapabilities />

      {/* 4. Cómo Funciona (Dark) */}
      <OperatorsHowItWorks />

      {/* 5. Contexto Visual y Hardware Real de Referencia (Light) */}
      <OperatorsVisualContext />

      {/* 6. Aplicaciones por Sector (Off-white) */}
      <OperatorsApplications />

      {/* 7. Tecnología en Campo y Dispositivos Adaptables (Light) */}
      <OperatorsHardware />

      {/* 8. Configuración Operativa y Pasos de Implementación (Off-white) */}
      <OperatorsOnboarding />

      {/* 9. Soluciones Complementarias Relacionadas (Light) */}
      <OperatorsRelated />

      {/* 10. Acompañamiento DUMAX con Foto Real (Light) */}
      <OperatorsSupport />

      {/* 11. CTA Final (Dark) */}
      <OperatorsFinalCTA />
    </main>
  );
}
