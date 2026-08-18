import React from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";
import { Button } from "@/components/ui/button";

export default function DesignSystemVerificationPage() {
  return (
    <div className="min-h-screen bg-bg-muted text-text-primary">
      {/* Header Banner */}
      <header className="border-b border-border-light bg-surface-light py-6">
        <Container>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-eyebrow text-text-secondary">
                DUMAX Web — Fase Foundation
              </span>
              <h1 className="text-h3 font-bold text-text-primary">
                Design System Foundation v1 (Verificación Visual)
              </h1>
            </div>
            <span className="inline-flex items-center rounded-md bg-surface-secondary px-3 py-1 text-label text-text-secondary">
              Página de prueba técnica temporal
            </span>
          </div>
        </Container>
      </header>

      <main>
        {/* 1. Typography Verification Section */}
        <Section className="border-b border-border-light bg-surface-light">
          <Container>
            <SectionHeader
              eyebrow="Tokens Tipográficos"
              title="Escala Tipográfica Oficial (Roboto)"
              description="Demostración de jerarquías tipográficas, pesos y comportamiento responsivo definidos en el Design System."
              alignment="left"
              theme="light"
              className="mb-12"
            />

            <div className="space-y-8 rounded-lg border border-border-light bg-bg-muted p-6 sm:p-8">
              <div>
                <span className="text-label text-text-muted">Display XL (72px / 44px — Weight 900)</span>
                <p className="text-display-xl font-black text-text-primary">
                  Display XL Roboto
                </p>
              </div>

              <div className="border-t border-border-light pt-6">
                <span className="text-label text-text-muted">Display (64px / 44px — Weight 900)</span>
                <p className="text-display font-black text-text-primary">
                  Display Heading Roboto
                </p>
              </div>

              <div className="border-t border-border-light pt-6">
                <span className="text-label text-text-muted">H1 (56px / 40px — Weight 700)</span>
                <h1 className="text-h1 font-bold text-text-primary">
                  Encabezado Principal H1
                </h1>
              </div>

              <div className="border-t border-border-light pt-6">
                <span className="text-label text-text-muted">H2 (44px / 34px — Weight 700)</span>
                <h2 className="text-h2 font-bold text-text-primary">
                  Encabezado de Sección H2
                </h2>
              </div>

              <div className="border-t border-border-light pt-6">
                <span className="text-label text-text-muted">H3 (32px / 28px — Weight 700)</span>
                <h3 className="text-h3 font-bold text-text-primary">
                  Subtítulo de Módulo H3
                </h3>
              </div>

              <div className="border-t border-border-light pt-6">
                <span className="text-label text-text-muted">H4 (24px / 22px — Weight 700)</span>
                <h4 className="text-h4 font-bold text-text-primary">
                  Encabezado de Tarjeta H4
                </h4>
              </div>

              <div className="border-t border-border-light pt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <span className="text-label text-text-muted">Body XL (20px — Weight 400)</span>
                  <p className="text-body-xl text-text-primary mt-1">
                    Texto introductorio de alto impacto para apertura de secciones y subtítulos descriptivos.
                  </p>
                </div>
                <div>
                  <span className="text-label text-text-muted">Body Large (18px — Weight 400)</span>
                  <p className="text-body-lg text-text-secondary mt-1">
                    Párrafos de descripción secundaria y soporte en encabezados de sección.
                  </p>
                </div>
              </div>

              <div className="border-t border-border-light pt-6 grid gap-6 md:grid-cols-3">
                <div>
                  <span className="text-label text-text-muted">Body (16px — Weight 400)</span>
                  <p className="text-body text-text-primary mt-1">
                    Cuerpo de texto estándar para contenido explicativo y lectura general.
                  </p>
                </div>
                <div>
                  <span className="text-label text-text-muted">Small (14px — Weight 400)</span>
                  <p className="text-small text-text-secondary mt-1">
                    Texto secundario, pies de tarjeta y detalles complementarios.
                  </p>
                </div>
                <div>
                  <span className="text-label text-text-muted">Label (13px — Weight 500)</span>
                  <p className="text-label text-text-muted mt-1">
                    ETIQUETAS Y METADATOS DE INTERFAZ
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* 2. Light Buttons & Primitives Section */}
        <Section className="border-b border-border-light bg-bg-muted">
          <Container>
            <SectionHeader
              eyebrow="Primitivas de Acción"
              title="Componente Button (Entorno Claro)"
              description="Variantes oficiales, tamaños y estados interactivos respetando la altura mínima (48px) y radio (10px)."
              alignment="left"
              theme="light"
              className="mb-10"
            />

            <div className="rounded-lg border border-border-light bg-surface-light p-6 sm:p-8">
              <div className="space-y-8">
                {/* Default Size */}
                <div>
                  <h4 className="text-h4 mb-4 text-text-primary">
                    Tamaño Default (min-h: 48px)
                  </h4>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary">Primary Button</Button>
                    <Button variant="secondary">Secondary Button</Button>
                    <Button variant="dark">Dark Button</Button>
                    <Button variant="ghost">Ghost Button</Button>
                  </div>
                </div>

                {/* Large Size */}
                <div className="border-t border-border-light pt-6">
                  <h4 className="text-h4 mb-4 text-text-primary">
                    Tamaño Large (min-h: 52px)
                  </h4>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary" size="large">
                      Primary Large
                    </Button>
                    <Button variant="secondary" size="large">
                      Secondary Large
                    </Button>
                    <Button variant="dark" size="large">
                      Dark Large
                    </Button>
                    <Button variant="ghost" size="large">
                      Ghost Large
                    </Button>
                  </div>
                </div>

                {/* Disabled States */}
                <div className="border-t border-border-light pt-6">
                  <h4 className="text-h4 mb-4 text-text-primary">
                    Estados Deshabilitados (Disabled)
                  </h4>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button variant="primary" disabled>
                      Primary Disabled
                    </Button>
                    <Button variant="secondary" disabled>
                      Secondary Disabled
                    </Button>
                    <Button variant="dark" disabled>
                      Dark Disabled
                    </Button>
                    <Button variant="ghost" disabled>
                      Ghost Disabled
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* 3. Dark Environment Verification Block */}
        <Section className="bg-bg-dark text-text-inverse">
          <Container>
            <SectionHeader
              eyebrow="Entorno Oscuro (DUMAX Dark)"
              title="Verificación de Contraste y Superficies Oscuras"
              description="Evaluación de legibilidad con DUMAX Black (#0C0C0C), Charcoal (#161719), bordes sutiles y acentos en DUMAX Green (#70F848)."
              alignment="left"
              theme="dark"
              className="mb-10"
            />

            {/* Dark UI Box Container */}
            <div className="rounded-xl border border-border-dark bg-surface-dark p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <span className="text-eyebrow text-brand-green">
                    Superficie Charcoal (#161719)
                  </span>
                  <h3 className="text-h3 font-bold text-text-inverse">
                    Control Total y Monitoreo Operativo
                  </h3>
                  <p className="text-body-lg text-text-inverse-secondary">
                    Este bloque valida el contraste del texto blanco sobre fondos oscuros y la visibilidad del llamado a la acción primario.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <Button variant="primary">
                      Solicitar demostración
                    </Button>
                    <Button variant="dark">
                      Acción secundaria
                    </Button>
                  </div>
                </div>

                {/* Dark Secondary Surface Sample */}
                <div className="rounded-lg border border-border-dark bg-surface-dark-secondary p-6">
                  <span className="text-eyebrow text-brand-green block mb-2">
                    Dark Surface Secondary (#1C1D20)
                  </span>
                  <p className="text-body text-text-inverse-secondary mb-4">
                    Demostración de jerarquía entre niveles de superficie oscura con bordes semitransparentes.
                  </p>
                  <div className="rounded-md border border-border-dark bg-brand-black p-4">
                    <span className="text-label text-text-inverse-secondary block">
                      Métrica de prueba
                    </span>
                    <span className="text-h2 font-bold text-brand-green">
                      +20,000
                    </span>
                    <p className="text-small text-text-inverse-secondary mt-1">
                      Muestra de número destacado con acento verde oficial.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Centered Dark SectionHeader Sample */}
            <div className="mt-16 pt-12 border-t border-border-dark">
              <SectionHeader
                eyebrow="Alineación Centrada"
                title="Encabezado Oscuro Centrado"
                description="Validación de encabezado con alineación centralizada para bloques de storytelling o llamados finales."
                alignment="center"
                theme="dark"
              />
            </div>
          </Container>
        </Section>
      </main>
    </div>
  );
}
