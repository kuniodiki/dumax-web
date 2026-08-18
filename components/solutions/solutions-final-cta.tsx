import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function SolutionsFinalCTA() {
  return (
    <Section className="relative overflow-hidden bg-bg-dark text-text-inverse border-t border-border-dark">
      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center space-y-6 sm:space-y-8">
          <div className="space-y-4">
            <span className="text-eyebrow text-brand-green font-medium tracking-wider">
              CONSULTORÍA & DIAGNÓSTICO
            </span>
            <h2 className="text-h2 sm:text-display font-bold tracking-tight text-text-inverse">
              ¿No sabes qué solución necesita tu operación?
            </h2>
            <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary leading-relaxed">
              Cuéntanos qué quieres controlar, reducir o mejorar. Nuestro equipo puede ayudarte a identificar la combinación de tecnología adecuada.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/solicitar-demo" className="w-full sm:w-auto">
              <Button variant="primary" size="large" className="w-full sm:w-auto">
                Hablar con un especialista
              </Button>
            </Link>
            <Link href="/solicitar-demo" className="w-full sm:w-auto">
              <Button variant="dark" size="large" className="w-full sm:w-auto">
                Solicitar una demostración
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default SolutionsFinalCTA;
