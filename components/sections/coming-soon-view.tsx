import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import type { ComingSoonEntry } from "@/content/coming-soon";

export function buildComingSoonMetadata(entry: ComingSoonEntry): Metadata {
  return {
    title: `${entry.title} — Próximamente | DUMAX`,
    description: entry.description,
    alternates: {
      canonical: entry.canonicalPath,
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

interface ComingSoonViewProps {
  entry: ComingSoonEntry;
}

const availableSolutions = [
  {
    title: "Monitoreo GPS",
    category: "Seguridad",
    href: "/soluciones/seguridad/monitoreo-gps",
  },
  {
    title: "Seguridad para carga",
    category: "Seguridad",
    href: "/soluciones/seguridad/seguridad-carga",
  },
  {
    title: "Seguridad para operadores",
    category: "Seguridad",
    href: "/soluciones/seguridad/seguridad-operadores",
  },
  {
    title: "Control de combustible",
    category: "Seguridad",
    href: "/soluciones/seguridad/control-combustible",
  },
  {
    title: "Ecodriving",
    category: "Eficiencia",
    href: "/soluciones/eficiencia/ecodriving",
  },
  {
    title: "Gestión de mantenimiento",
    category: "Eficiencia",
    href: "/soluciones/eficiencia/mantenimiento",
  },
];

export function ComingSoonView({ entry }: ComingSoonViewProps) {
  const primaryHref = entry.backHref ?? "/soluciones";
  const primaryLabel = entry.backLabel ?? "Explorar soluciones disponibles";

  return (
    <div className="flex flex-col min-h-screen bg-bg-muted">
      {/* Dark Hero Section */}
      <Section className="bg-bg-dark text-text-inverse pt-16 pb-20 sm:pt-20 sm:pb-24 border-b border-border-dark">
        <Container>
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-green/30 bg-brand-green/10 px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-brand-green"
              />
              <span className="text-eyebrow text-brand-green font-semibold tracking-wider">
                PRÓXIMAMENTE
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-eyebrow text-text-muted">{entry.eyebrow}</p>
              <h1 className="text-h1 sm:text-display font-black tracking-tight text-text-inverse">
                {entry.title}
              </h1>
              <p className="text-body-lg text-text-inverse-secondary max-w-2xl leading-relaxed">
                {entry.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link href={primaryHref}>
                <Button variant="primary" size="large" className="w-full sm:w-auto">
                  {primaryLabel}
                </Button>
              </Link>
              <Link href="/acceso-plataformas">
                <Button variant="dark" size="large" className="w-full sm:w-auto">
                  Entrar a plataforma
                </Button>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center px-4 py-3 text-small font-medium text-text-inverse-secondary hover:text-brand-green transition-colors"
              >
                ← Ir al inicio
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Active Sections Directory */}
      <Section className="py-14 sm:py-18">
        <Container>
          <div className="space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-h4 font-bold text-text-primary">
                Secciones disponibles actualmente
              </h2>
              <p className="text-small text-text-secondary">
                Explora las soluciones ya publicadas en el nuevo portal de DUMAX o ingresa directamente a tu plataforma de monitoreo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableSolutions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-xl border border-border-light bg-surface-light p-5 flex items-center justify-between gap-4 hover:border-brand-black/40 transition-all duration-150 shadow-xs"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-text-muted block">
                      {item.category}
                    </span>
                    <span className="text-body font-bold text-text-primary group-hover:text-brand-black block">
                      {item.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-text-muted group-hover:text-text-primary group-hover:translate-x-0.5 transition-all"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

export default ComingSoonView;
