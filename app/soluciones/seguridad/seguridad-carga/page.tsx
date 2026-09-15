import type { Metadata } from "next";
import { CargoHero } from "@/components/solutions/detail/cargo/cargo-hero";
import { CargoChallenges } from "@/components/solutions/detail/cargo/cargo-challenges";
import { CargoCapabilities } from "@/components/solutions/detail/cargo/cargo-capabilities";
import { CargoHowItWorks } from "@/components/solutions/detail/cargo/cargo-how-it-works";
import { CargoProductPreview } from "@/components/solutions/detail/cargo/cargo-product-preview";
import { CargoApplications } from "@/components/solutions/detail/cargo/cargo-applications";
import { CargoHardware } from "@/components/solutions/detail/cargo/cargo-hardware";
import { CargoOnboarding } from "@/components/solutions/detail/cargo/cargo-onboarding";
import { CargoRelated } from "@/components/solutions/detail/cargo/cargo-related";
import { CargoSupport } from "@/components/solutions/detail/cargo/cargo-support";
import { CargoFinalCTA } from "@/components/solutions/detail/cargo/cargo-final-cta";

export const metadata: Metadata = {
  title: "Seguridad para carga y remolques | DUMAX",
  description:
    "Conoce la solución DUMAX para seguimiento de cajas, remolques y activos mediante ubicación, geocercas, eventos y sensores compatibles.",
  alternates: {
    canonical: "/soluciones/seguridad/seguridad-carga",
  },
  openGraph: {
    title: "Seguridad para carga y remolques | DUMAX",
    description:
      "Conoce la solución DUMAX para seguimiento de cajas, remolques y activos mediante ubicación, geocercas, eventos y sensores compatibles.",
    url: "/soluciones/seguridad/seguridad-carga",
    type: "website",
  },
};

export default function CargoSecurityPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) with Breadcrumb and Conceptual Telematics Visual */}
      <CargoHero />

      {/* 2. El Reto Operativo (Light) */}
      <CargoChallenges />

      {/* 3. Capacidades Principales (Off-white) */}
      <CargoCapabilities />

      {/* 4. Cómo Funciona (Dark) */}
      <CargoHowItWorks />

      {/* 5. Proof of Product - Real DUMAX Lite Cartographic Preview (Light) */}
      <CargoProductPreview />

      {/* 6. Aplicaciones por Sector (Off-white) */}
      <CargoApplications />

      {/* 7. Hardware Relevante y Dispositivos Reales (Light) */}
      <CargoHardware />

      {/* 8. Configuración Operativa y Pasos de Implementación (Off-white) */}
      <CargoOnboarding />

      {/* 9. Soluciones Complementarias Relacionadas (Light) */}
      <CargoRelated />

      {/* 10. Acompañamiento DUMAX con Foto Real Diferenciada (Light) */}
      <CargoSupport />

      {/* 11. CTA Final (Dark) */}
      <CargoFinalCTA />
    </main>
  );
}
