import type { Metadata } from "next";
import { EcodrivingHero } from "@/components/solutions/detail/ecodriving/ecodriving-hero";
import { EcodrivingChallenges } from "@/components/solutions/detail/ecodriving/ecodriving-challenges";
import { EcodrivingCapabilities } from "@/components/solutions/detail/ecodriving/ecodriving-capabilities";
import { EcodrivingHowItWorks } from "@/components/solutions/detail/ecodriving/ecodriving-how-it-works";
import { EcodrivingProductPreview } from "@/components/solutions/detail/ecodriving/ecodriving-product-preview";
import { EcodrivingApplications } from "@/components/solutions/detail/ecodriving/ecodriving-applications";
import { EcodrivingHardware } from "@/components/solutions/detail/ecodriving/ecodriving-hardware";
import { EcodrivingOnboarding } from "@/components/solutions/detail/ecodriving/ecodriving-onboarding";
import { EcodrivingRelated } from "@/components/solutions/detail/ecodriving/ecodriving-related";
import { EcodrivingSupport } from "@/components/solutions/detail/ecodriving/ecodriving-support";
import { EcodrivingFinalCTA } from "@/components/solutions/detail/ecodriving/ecodriving-final-cta";

export const metadata: Metadata = {
  title: "Ecodriving para flotas | DUMAX",
  description:
    "Analiza eventos de conducción, recorridos e historial con herramientas DUMAX de Ecodriving disponibles en planes compatibles.",
  alternates: {
    canonical: "/soluciones/eficiencia/ecodriving",
  },
  openGraph: {
    title: "Ecodriving para flotas | DUMAX",
    description:
      "Analiza eventos de conducción, recorridos e historial con herramientas DUMAX de Ecodriving disponibles en planes compatibles.",
    url: "/soluciones/eficiencia/ecodriving",
    type: "website",
  },
};

export default function EcodrivingPage() {
  return (
    <main className="flex flex-col min-h-screen bg-bg-light">
      {/* 1. Hero (Dark) */}
      <EcodrivingHero />

      {/* 2. El reto (Light) */}
      <EcodrivingChallenges />

      {/* 3. Capacidades (Off-white) */}
      <EcodrivingCapabilities />

      {/* 4. Cómo funciona (Dark) */}
      <EcodrivingHowItWorks />

      {/* 5. Proof of Product (Light) */}
      <EcodrivingProductPreview />

      {/* 6. Aplicaciones (Off-white) */}
      <EcodrivingApplications />

      {/* 7. Tecnología en campo (Light) */}
      <EcodrivingHardware />

      {/* 8. Configuración operativa (Off-white) */}
      <EcodrivingOnboarding />

      {/* 9. Soluciones relacionadas (Light) */}
      <EcodrivingRelated />

      {/* 10. Acompañamiento DUMAX (Light) */}
      <EcodrivingSupport />

      {/* 11. CTA final (Dark) */}
      <EcodrivingFinalCTA />
    </main>
  );
}
