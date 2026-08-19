import type { Metadata } from "next";
import { GpsHero } from "@/components/solutions/detail/gps/gps-hero";
import { GpsChallenges } from "@/components/solutions/detail/gps/gps-challenges";
import { GpsCapabilities } from "@/components/solutions/detail/gps/gps-capabilities";
import { GpsHowItWorks } from "@/components/solutions/detail/gps/gps-how-it-works";
import { GpsProductPreview } from "@/components/solutions/detail/gps/gps-product-preview";
import { GpsApplications } from "@/components/solutions/detail/gps/gps-applications";
import { GpsHardware } from "@/components/solutions/detail/gps/gps-hardware";
import { GpsOnboarding } from "@/components/solutions/detail/gps/gps-onboarding";
import { GpsRelated } from "@/components/solutions/detail/gps/gps-related";
import { GpsSupport } from "@/components/solutions/detail/gps/gps-support";
import { GpsFinalCTA } from "@/components/solutions/detail/gps/gps-final-cta";

export const metadata: Metadata = {
  title: "Monitoreo GPS para flotas | DUMAX",
  description:
    "Conoce la solución de monitoreo GPS DUMAX para consultar ubicación, recorridos, estados, geocercas y eventos relevantes de tu flota.",
  alternates: {
    canonical: "/soluciones/seguridad/monitoreo-gps",
  },
  openGraph: {
    title: "Monitoreo GPS para flotas | DUMAX",
    description:
      "Conoce la solución de monitoreo GPS DUMAX para consultar ubicación, recorridos, estados, geocercas y eventos relevantes de tu flota.",
    url: "/soluciones/seguridad/monitoreo-gps",
    type: "website",
  },
};

export default function GpsMonitoringPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) with Breadcrumb and Conceptual Telematics Visual */}
      <GpsHero />

      {/* 2. El Reto Operativo (Light) */}
      <GpsChallenges />

      {/* 3. Capacidades Principales (Off-white) */}
      <GpsCapabilities />

      {/* 4. Cómo Funciona (Dark) */}
      <GpsHowItWorks />

      {/* 5. Proof of Product - Real DUMAX Lite Screenshot (Light) */}
      <GpsProductPreview />

      {/* 6. Aplicaciones por Sector (Light / Off-white) */}
      <GpsApplications />

      {/* 7. Hardware Compatible y Dispositivos Reales (Light) */}
      <GpsHardware />

      {/* 8. Configuración Operativa y Pasos de Implementación (Off-white) */}
      <GpsOnboarding />

      {/* 9. Soluciones Complementarias Relacionadas (Light) */}
      <GpsRelated />

      {/* 10. Acompañamiento DUMAX con Foto Real (Light) */}
      <GpsSupport />

      {/* 11. CTA Final (Dark) */}
      <GpsFinalCTA />
    </main>
  );
}
