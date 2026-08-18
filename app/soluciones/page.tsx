import React from "react";
import type { Metadata } from "next";
import { SolutionsHero } from "@/components/solutions/solutions-hero";
import { SolutionsEcosystem } from "@/components/solutions/solutions-ecosystem";
import { SolutionsPillars } from "@/components/solutions/solutions-pillars";
import { SolutionsSecurity } from "@/components/solutions/solutions-security";
import { SolutionsEfficiency } from "@/components/solutions/solutions-efficiency";
import { SolutionsTechnology } from "@/components/solutions/solutions-technology";
import { SolutionsHardware } from "@/components/solutions/solutions-hardware";
import { SolutionsMethodology } from "@/components/solutions/solutions-methodology";
import { SolutionsIndustries } from "@/components/solutions/solutions-industries";
import { SolutionsSupport } from "@/components/solutions/solutions-support";
import { SolutionsFinalCTA } from "@/components/solutions/solutions-final-cta";

export const metadata: Metadata = {
  title: "Soluciones para gestión, telemetría y seguridad de flotas | DUMAX",
  description:
    "Conoce las soluciones DUMAX para seguridad, eficiencia operativa, tecnología e integración de operaciones de flota, vehículos, carga y transporte.",
  alternates: {
    canonical: "/soluciones",
  },
  openGraph: {
    title: "Soluciones para gestión, telemetría y seguridad de flotas | DUMAX",
    description:
      "Tecnología integral que conecta hardware, telemetría, software e integraciones empresariales para el control total de tu operación.",
    url: "/soluciones",
    type: "website",
  },
};

export default function SolucionesPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionsEcosystem />
      <SolutionsPillars />
      <SolutionsSecurity />
      <SolutionsEfficiency />
      <SolutionsTechnology />
      <SolutionsHardware />
      <SolutionsMethodology />
      <SolutionsIndustries />
      <SolutionsSupport />
      <SolutionsFinalCTA />
    </>
  );
}
