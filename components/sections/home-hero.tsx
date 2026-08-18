import React from "react";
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

          {/* Right Column: Telematics Interface Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border-dark bg-surface-dark p-5 sm:p-6 shadow-2xl space-y-4">
              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-border-dark pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-green animate-pulse" />
                  <span className="text-label text-text-inverse font-medium">
                    MONITOREO EN TIEMPO REAL
                  </span>
                </div>
                <span className="text-label text-text-muted">
                  Flota Activa
                </span>
              </div>

              {/* Status Cards */}
              <div className="space-y-3">
                {/* Unit 1 */}
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-body font-bold text-text-inverse">
                        Unidad 014
                      </span>
                      <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium bg-brand-green/15 text-brand-green">
                        En movimiento
                      </span>
                    </div>
                    <p className="text-small text-text-inverse-secondary">
                      Ruta México — Querétaro · 82 km/h
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-label font-bold text-text-inverse block">
                      94%
                    </span>
                    <span className="text-[11px] text-text-muted">
                      Combustible
                    </span>
                  </div>
                </div>

                {/* Unit 2 */}
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-body font-bold text-text-inverse">
                        Unidad 027
                      </span>
                      <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium bg-white/10 text-text-inverse-secondary">
                        Detenida
                      </span>
                    </div>
                    <p className="text-small text-text-inverse-secondary">
                      CEDIS Norte · Motor apagado
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-label font-bold text-text-inverse block">
                      78%
                    </span>
                    <span className="text-[11px] text-text-muted">
                      Combustible
                    </span>
                  </div>
                </div>

                {/* Unit 3 / Event */}
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-3.5 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-body font-bold text-text-inverse">
                        Unidad 089
                      </span>
                      <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium bg-brand-green/15 text-brand-green">
                        En movimiento
                      </span>
                    </div>
                    <p className="text-small text-text-inverse-secondary">
                      Arribo a Geocerca Autorizada
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-label font-bold text-brand-green block">
                      Normal
                    </span>
                    <span className="text-[11px] text-text-muted">
                      Temp: -18°C
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Summary Bar */}
              <div className="rounded-lg bg-brand-black p-3 flex items-center justify-between text-small border border-border-dark">
                <span className="text-text-inverse-secondary">
                  Telemetría y sensores activos
                </span>
                <span className="text-brand-green font-medium">
                  Operación segura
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
