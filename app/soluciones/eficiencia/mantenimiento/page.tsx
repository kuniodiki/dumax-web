import type { Metadata } from "next";
import { MaintenanceHero } from "@/components/solutions/detail/maintenance/maintenance-hero";
import { MaintenanceChallenges } from "@/components/solutions/detail/maintenance/maintenance-challenges";
import { MaintenanceCapabilities } from "@/components/solutions/detail/maintenance/maintenance-capabilities";
import { MaintenanceHowItWorks } from "@/components/solutions/detail/maintenance/maintenance-how-it-works";
import { MaintenanceProductPreview } from "@/components/solutions/detail/maintenance/maintenance-product-preview";
import { MaintenanceApplications } from "@/components/solutions/detail/maintenance/maintenance-applications";
import { MaintenanceHardware } from "@/components/solutions/detail/maintenance/maintenance-hardware";
import { MaintenanceOnboarding } from "@/components/solutions/detail/maintenance/maintenance-onboarding";
import { MaintenanceRelated } from "@/components/solutions/detail/maintenance/maintenance-related";
import { MaintenanceSupport } from "@/components/solutions/detail/maintenance/maintenance-support";
import { MaintenanceFinalCTA } from "@/components/solutions/detail/maintenance/maintenance-final-cta";

export const metadata: Metadata = {
  title: "Gestión de mantenimiento de flotas | DUMAX",
  description:
    "Organiza servicios, historial y seguimiento de mantenimiento de flotas con herramientas DUMAX disponibles según plan y configuración.",
  alternates: {
    canonical: "/soluciones/eficiencia/mantenimiento",
  },
  openGraph: {
    title: "Gestión de mantenimiento de flotas | DUMAX",
    description:
      "Organiza servicios, historial y seguimiento de mantenimiento de flotas con herramientas DUMAX disponibles según plan y configuración.",
    url: "/soluciones/eficiencia/mantenimiento",
    type: "website",
  },
};

export default function MaintenancePage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) */}
      <MaintenanceHero />

      {/* 2. El reto (Light) */}
      <MaintenanceChallenges />

      {/* 3. Capacidades (Off-white) */}
      <MaintenanceCapabilities />

      {/* 4. Cómo funciona (Dark) */}
      <MaintenanceHowItWorks />

      {/* 5. Proof of Product (Light) */}
      <MaintenanceProductPreview />

      {/* 6. Aplicaciones (Off-white) */}
      <MaintenanceApplications />

      {/* 7. Tecnología en campo (Light) */}
      <MaintenanceHardware />

      {/* 8. Configuración operativa (Off-white) */}
      <MaintenanceOnboarding />

      {/* 9. Soluciones relacionadas (Light) */}
      <MaintenanceRelated />

      {/* 10. Acompañamiento DUMAX (Light) */}
      <MaintenanceSupport />

      {/* 11. CTA final (Dark) */}
      <MaintenanceFinalCTA />
    </main>
  );
}
