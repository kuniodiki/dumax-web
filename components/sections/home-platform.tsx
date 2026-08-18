import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

const operationalSteps = [
  {
    step: "01",
    title: "Captura",
    description:
      "GPS, sensores y dispositivos generan información de la operación.",
  },
  {
    step: "02",
    title: "Conecta",
    description:
      "La información de las unidades se concentra en las herramientas de DUMAX.",
  },
  {
    step: "03",
    title: "Analiza",
    description:
      "Consulta ubicación, estados, eventos, rutas y otros datos relevantes desde una vista centralizada.",
  },
  {
    step: "04",
    title: "Actúa",
    description:
      "Utiliza la información disponible para dar seguimiento a la operación y tomar decisiones con mayor contexto.",
  },
];

export function HomePlatform() {
  return (
    <Section className="border-b border-border-dark bg-bg-dark text-text-inverse">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeader
            eyebrow="VISIBILIDAD OPERATIVA"
            title="Toda tu operación en una sola vista."
            description="Centraliza información de vehículos, rutas, alertas, mantenimiento, combustible y desempeño para tomar decisiones con mayor contexto."
            alignment="left"
            theme="dark"
          />
          <Link href="/solicitar-demo">
            <Button variant="primary" size="default" className="shrink-0">
              Solicitar demostración
            </Button>
          </Link>
        </div>

        {/* Platform Showcase Frame */}
        <div className="rounded-2xl border border-border-dark bg-surface-dark p-4 sm:p-6 lg:p-8 shadow-2xl space-y-6">
          {/* Top Bar of Platform Showcase */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-green animate-pulse" />
                <span className="text-body font-bold text-text-inverse">
                  DUMAX LITE
                </span>
                <span className="text-label text-text-muted hidden sm:inline">
                  · Consola Central de Telemetría
                </span>
              </div>
              <p className="text-small text-text-inverse-secondary">
                Visualiza unidades, estados y eventos desde una interfaz centralizada.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-surface-dark-secondary px-3 py-1 text-small text-text-inverse-secondary border border-border-dark">
                Monitoreo en Vivo
              </span>
              <span className="rounded bg-brand-green/15 text-brand-green px-3 py-1 text-small font-medium border border-brand-green/20">
                Plataforma Activa
              </span>
            </div>
          </div>

          {/* Screenshots Grid: Main Panel + Ecosystem Menu */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Primary View: Main Telematics Panel (8 cols) */}
            <div className="lg:col-span-8 rounded-xl border border-border-dark bg-brand-black overflow-hidden shadow-lg flex flex-col">
              <div className="flex items-center justify-between border-b border-border-dark px-4 py-2.5 bg-surface-dark-secondary text-[12px] text-text-muted">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                  <span className="text-text-inverse font-medium pl-1">
                    Panel Principal — Ubicación & Telemetría
                  </span>
                </div>
                <span className="text-brand-green font-medium">
                  Mapa Interactivo
                </span>
              </div>
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-brand-black">
                <Image
                  src="/images/PANEL PRINCIPAL DUMAX LITE.png"
                  alt="Panel principal de DUMAX LITE mostrando mapa interactivo, estatus de unidades y monitoreo en tiempo real"
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-contain object-top"
                />
              </div>
            </div>

            {/* Secondary View: Application Ecosystem (4 cols) */}
            <div className="lg:col-span-4 rounded-xl border border-border-dark bg-surface-dark-secondary overflow-hidden shadow-lg flex flex-col">
              <div className="flex items-center justify-between border-b border-border-dark px-4 py-2.5 bg-surface-dark text-[12px] text-text-muted">
                <span className="text-text-inverse font-medium">
                  Ecosistema de Aplicaciones
                </span>
                <span className="text-brand-green font-medium">
                  Módulos
                </span>
              </div>
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] bg-brand-black border-b border-border-dark">
                <Image
                  src="/images/MENU DE OPCIONES DUMAX LITE.png"
                  alt="Menú y ecosistema de aplicaciones modulares de DUMAX LITE"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-contain object-top"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <span className="text-label font-bold text-text-inverse block">
                  Herramientas Especializadas
                </span>
                <p className="text-small text-text-inverse-secondary leading-relaxed">
                  Accede a distintas herramientas de gestión desde el ecosistema DUMAX LITE.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Operational Steps: Captura, Conecta, Analiza, Actúa */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-10 sm:mt-12">
          {operationalSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-xl border border-border-dark bg-surface-dark p-5 space-y-3"
            >
              <div className="flex items-baseline justify-between border-b border-border-dark/60 pb-3">
                <span className="text-h4 font-bold text-brand-green">
                  {step.step}
                </span>
                <span className="text-body font-bold text-text-inverse">
                  {step.title}
                </span>
              </div>
              <p className="text-small text-text-inverse-secondary leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default HomePlatform;
