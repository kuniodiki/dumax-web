import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function OperatorsFinalCTA() {
  return (
    <Section className="relative overflow-hidden bg-bg-dark text-text-inverse py-20 sm:py-24 lg:py-28">
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-dark-surface via-bg-dark to-bg-dark opacity-90 pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative z-10 text-center max-w-3xl mx-auto space-y-8">
        <div className="space-y-4">
          <span className="text-eyebrow text-brand-green font-medium tracking-wider block">
            SEGURIDAD PARA OPERADORES
          </span>
          <h2 className="text-h2 sm:text-h1 font-bold text-text-inverse tracking-tight">
            Cuéntanos qué eventos necesitas entender mejor.
          </h2>
          <p className="text-body-lg text-text-inverse-secondary leading-relaxed max-w-2xl mx-auto">
            Podemos ayudarte a definir una combinación de telemetría y tecnologías compatibles para dar mayor contexto al seguimiento de tus operadores.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link href="/solicitar-demo">
            <Button variant="primary" size="large" className="w-full sm:w-auto">
              Solicitar una demostración
            </Button>
          </Link>
          <Link href="/solicitar-demo">
            <Button variant="dark" size="large" className="w-full sm:w-auto">
              Hablar con un especialista
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export default OperatorsFinalCTA;
