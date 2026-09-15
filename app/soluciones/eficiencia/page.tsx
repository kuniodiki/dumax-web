import type { Metadata } from "next";
import { EfficiencyHero } from "@/components/solutions/efficiency/efficiency-hero";
import { EfficiencyChallenges } from "@/components/solutions/efficiency/efficiency-challenges";
import { EfficiencyPillars } from "@/components/solutions/efficiency/efficiency-pillars";
import { EfficiencyConnected } from "@/components/solutions/efficiency/efficiency-connected";
import { EfficiencyApplications } from "@/components/solutions/efficiency/efficiency-applications";
import { EfficiencyWorkflow } from "@/components/solutions/efficiency/efficiency-workflow";
import { EfficiencyTechnology } from "@/components/solutions/efficiency/efficiency-technology";
import { EfficiencyMethodology } from "@/components/solutions/efficiency/efficiency-methodology";
import { EfficiencyRelated } from "@/components/solutions/efficiency/efficiency-related";
import { EfficiencySupport } from "@/components/solutions/efficiency/efficiency-support";
import { EfficiencyFinalCTA } from "@/components/solutions/efficiency/efficiency-final-cta";

export const metadata: Metadata = {
  title: "Soluciones de eficiencia para flotas | DUMAX",
  description:
    "Conoce las soluciones DUMAX para conducción, mantenimiento, logística, costos, utilización de flota, formularios y operaciones agrícolas.",
  alternates: {
    canonical: "/soluciones/eficiencia",
  },
  openGraph: {
    title: "Soluciones de eficiencia para flotas | DUMAX",
    description:
      "Conoce las soluciones DUMAX para conducción, mantenimiento, logística, costos, utilización de flota, formularios y operaciones agrícolas.",
    url: "/soluciones/eficiencia",
    type: "website",
  },
};

export default function EfficiencySolutionsPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) */}
      <EfficiencyHero />

      {/* 2. El reto operativo (Light) */}
      <EfficiencyChallenges />

      {/* 3. Soluciones de eficiencia (Off-white) - id="soluciones-eficiencia" */}
      <EfficiencyPillars />

      {/* 4. Eficiencia conectada (Dark) */}
      <EfficiencyConnected />

      {/* 5. Áreas de aplicación (Light) */}
      <EfficiencyApplications />

      {/* 6. De los datos a la decisión (Off-white) */}
      <EfficiencyWorkflow />

      {/* 7. Tecnología y módulos (Light) */}
      <EfficiencyTechnology />

      {/* 8. Configuración operativa (Off-white) */}
      <EfficiencyMethodology />

      {/* 9. Soluciones relacionadas (Light) */}
      <EfficiencyRelated />

      {/* 10. Acompañamiento DUMAX con foto real (Light) */}
      <EfficiencySupport />

      {/* 11. CTA final (Dark) */}
      <EfficiencyFinalCTA />
    </main>
  );
}
