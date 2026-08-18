import type { Metadata } from "next";
import { SecurityHero } from "@/components/solutions/security/security-hero";
import { SecurityChallenges } from "@/components/solutions/security/security-challenges";
import { SecurityPillars } from "@/components/solutions/security/security-pillars";
import { SecurityConnected } from "@/components/solutions/security/security-connected";
import { SecurityApplications } from "@/components/solutions/security/security-applications";
import { SecurityHardware } from "@/components/solutions/security/security-hardware";
import { SecurityWorkflow } from "@/components/solutions/security/security-workflow";
import { SecurityRelated } from "@/components/solutions/security/security-related";
import { SecuritySupport } from "@/components/solutions/security/security-support";
import { SecurityFinalCTA } from "@/components/solutions/security/security-final-cta";

export const metadata: Metadata = {
  title: "Soluciones de seguridad para flotas | DUMAX",
  description:
    "Conoce las soluciones DUMAX para monitoreo GPS, seguridad de carga, operadores y control de combustible.",
  alternates: {
    canonical: "/soluciones/seguridad",
  },
  openGraph: {
    title: "Soluciones de seguridad para flotas | DUMAX",
    description:
      "Conoce las soluciones DUMAX para monitoreo GPS, seguridad de carga, operadores y control de combustible.",
    url: "/soluciones/seguridad",
    type: "website",
  },
};

export default function SecuritySolutionsPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) */}
      <SecurityHero />

      {/* 2. El reto operativo (Light) */}
      <SecurityChallenges />

      {/* 3. Cuatro soluciones (Light/Off-white) - id="soluciones-seguridad" */}
      <SecurityPillars />

      {/* 4. Seguridad conectada (Dark) */}
      <SecurityConnected />

      {/* 5. Aplicaciones por tipo de flota (Light) */}
      <SecurityApplications />

      {/* 6. Tecnología en campo y dispositivos reales (Light) */}
      <SecurityHardware />

      {/* 7. De la alerta a la acción (Off-white) */}
      <SecurityWorkflow />

      {/* 8. Soluciones complementarias (Light) */}
      <SecurityRelated />

      {/* 9. Acompañamiento DUMAX con foto real (Light) */}
      <SecuritySupport />

      {/* 10. CTA final (Dark) */}
      <SecurityFinalCTA />
    </main>
  );
}
