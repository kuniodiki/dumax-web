import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export function HomeFinalCTA() {
  return (
    <Section className="bg-bg-dark text-text-inverse py-20 sm:py-24 lg:py-28 relative overflow-hidden">
      <Container>
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <div className="space-y-4">
            <span className="text-eyebrow text-brand-green font-medium tracking-wider">
              INICIA LA EVOLUCIÓN DE TU FLOTA
            </span>
            <h2 className="text-display sm:text-h1 font-bold text-text-inverse tracking-tight">
              Descubre cuánto control puedes tener sobre tu operación.
            </h2>
            <p className="text-body-lg sm:text-body-xl text-text-inverse-secondary max-w-2xl mx-auto leading-relaxed">
              Conoce cómo DUMAX puede adaptar tecnología, telemetría y datos a las necesidades específicas de tu flota.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/solicitar-demo" className="w-full sm:w-auto">
              <Button variant="primary" size="large" className="w-full sm:w-auto">
                Solicitar una demostración
              </Button>
            </Link>
            <Link href="/contacto" className="w-full sm:w-auto">
              <Button variant="dark" size="large" className="w-full sm:w-auto">
                Hablar con un especialista
              </Button>
            </Link>
          </div>

          <p className="text-label text-text-muted pt-4">
            Sin compromisos iniciales · Asesoría técnica especializada para empresas en México
          </p>
        </div>
      </Container>
    </Section>
  );
}

export default HomeFinalCTA;
