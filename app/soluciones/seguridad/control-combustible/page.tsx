import type { Metadata } from "next";
import { FuelHero } from "@/components/solutions/detail/fuel/fuel-hero";
import { FuelChallenges } from "@/components/solutions/detail/fuel/fuel-challenges";
import { FuelCapabilities } from "@/components/solutions/detail/fuel/fuel-capabilities";
import { FuelHowItWorks } from "@/components/solutions/detail/fuel/fuel-how-it-works";
import { FuelProductPreview } from "@/components/solutions/detail/fuel/fuel-product-preview";
import { FuelApplications } from "@/components/solutions/detail/fuel/fuel-applications";
import { FuelHardware } from "@/components/solutions/detail/fuel/fuel-hardware";
import { FuelOnboarding } from "@/components/solutions/detail/fuel/fuel-onboarding";
import { FuelRelated } from "@/components/solutions/detail/fuel/fuel-related";
import { FuelSupport } from "@/components/solutions/detail/fuel/fuel-support";
import { FuelFinalCTA } from "@/components/solutions/detail/fuel/fuel-final-cta";

export const metadata: Metadata = {
  title: "Control de combustible para flotas | DUMAX",
  description:
    "Conoce la solución DUMAX para seguimiento de niveles, cargas, descargas y variaciones de combustible mediante sensores y telemetría.",
  alternates: {
    canonical: "/soluciones/seguridad/control-combustible",
  },
  openGraph: {
    title: "Control de combustible para flotas | DUMAX",
    description:
      "Conoce la solución DUMAX para seguimiento de niveles, cargas, descargas y variaciones de combustible mediante sensores y telemetría.",
    url: "/soluciones/seguridad/control-combustible",
    type: "website",
  },
};

export default function FuelControlPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) with Breadcrumb and Conceptual Telematics Visual */}
      <FuelHero />

      {/* 2. El Reto Operativo (Light) */}
      <FuelChallenges />

      {/* 3. Capacidades Principales (Off-white) */}
      <FuelCapabilities />

      {/* 4. Cómo Funciona (Dark) */}
      <FuelHowItWorks />

      {/* 5. Visibilidad Operativa - Plataforma DUMAX Lite y Aclaración (Light) */}
      <FuelProductPreview />

      {/* 6. Aplicaciones por Sector (Off-white) */}
      <FuelApplications />

      {/* 7. Tecnología en Campo y Hardware Telemático Relevante (Light) */}
      <FuelHardware />

      {/* 8. Configuración Operativa y Pasos de Implementación (Off-white) */}
      <FuelOnboarding />

      {/* 9. Soluciones Complementarias Relacionadas (Light) */}
      <FuelRelated />

      {/* 10. Acompañamiento DUMAX con Foto Real Cintermex (Light) */}
      <FuelSupport />

      {/* 11. CTA Final (Dark) */}
      <FuelFinalCTA />
    </main>
  );
}
