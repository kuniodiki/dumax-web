import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <Section className="relative overflow-hidden bg-bg-dark text-text-inverse pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 border-b border-border-dark">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <span className="text-eyebrow text-brand-green font-medium tracking-wider">
                TECNOLOGÍA PARA OPERACIONES DE FLOTA
              </span>
              <h1 className="text-display sm:text-display-xl font-black tracking-tight text-text-inverse max-w-2xl">
                Control total de tu operación.
              </h1>
              <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary max-w-xl leading-relaxed">
                Seguridad, telemetría e inteligencia para conectar vehículos, operadores, carga y datos en una sola operación.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/solicitar-demo">
                <Button variant="primary" size="large" className="w-full sm:w-auto">
                  Solicitar una demostración
                </Button>
              </Link>
              <Link href="/soluciones">
                <Button variant="dark" size="large" className="w-full sm:w-auto">
                  Explorar soluciones
                </Button>
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border-dark max-w-lg">
              <div>
                <span className="text-h4 sm:text-h3 font-bold text-brand-green block">
                  +20k
                </span>
                <span className="text-small text-text-inverse-secondary">
                  Dispositivos
                </span>
              </div>
              <div>
                <span className="text-h4 sm:text-h3 font-bold text-brand-green block">
                  1,398
                </span>
                <span className="text-small text-text-inverse-secondary">
                  Clientes
                </span>
              </div>
              <div>
                <span className="text-h4 sm:text-h3 font-bold text-brand-green block">
                  +10 años
                </span>
                <span className="text-small text-text-inverse-secondary">
                  Experiencia
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Real DUMAX LITE Telematics Interface */}
          <div className="lg:col-span-5">
            <div className="rounded-[16px] border border-border-dark bg-surface-dark overflow-hidden shadow-2xl flex flex-col">
              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-border-dark px-4 py-3 bg-surface-dark-secondary/80">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-green" />
                  <span className="text-label font-bold text-text-inverse tracking-wide">
                    DUMAX LITE
                  </span>
                  <span className="text-[12px] text-text-muted hidden sm:inline">
                    · Monitoreo y gestión de flota
                  </span>
                </div>
                <span className="rounded bg-brand-green/15 text-brand-green text-[11px] font-medium px-2 py-0.5 border border-brand-green/20">
                  En vivo
                </span>
              </div>

              {/* Real Screenshot Preview */}
              <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] bg-brand-black overflow-hidden">
                <Image
                  src="/images/PANEL PRINCIPAL DUMAX LITE.png"
                  alt="Interfaz de DUMAX LITE mostrando monitoreo de unidades y mapa en tiempo real"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-left-top"
                />
              </div>

              {/* Footer Bar */}
              <div className="flex items-center justify-between border-t border-border-dark px-4 py-2.5 bg-surface-dark text-small">
                <span className="text-text-inverse-secondary text-[13px]">
                  Monitoreo y gestión de flota
                </span>
                <span className="text-brand-green font-medium text-[12px]">
                  Telemetría activa
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default HomeHero;
