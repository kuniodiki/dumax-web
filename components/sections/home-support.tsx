import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

const pillars = [
  {
    number: "01",
    title: "Consultoría",
    desc: "Configuramos soluciones considerando las necesidades reales de cada operación.",
  },
  {
    number: "02",
    title: "Capacitación",
    desc: "Ayudamos a los equipos a aprovechar mejor las herramientas disponibles.",
  },
  {
    number: "03",
    title: "Soporte",
    desc: "Acompañamiento operativo para resolver necesidades relacionadas con el servicio.",
  },
  {
    number: "04",
    title: "Tecnología",
    desc: "Ingeniería, integraciones y desarrollos para adaptar la solución a procesos específicos.",
  },
];

export function HomeSupport() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Real Team Photography */}
          <div className="lg:col-span-5 w-full">
            <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] w-full rounded-2xl overflow-hidden border border-border-light bg-bg-muted shadow-card">
              <Image
                src="/images/equipo-dumax-stand.webp"
                alt="Equipo de especialistas y colaboradores de DUMAX"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  Equipo DUMAX
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy and Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-eyebrow font-bold text-brand-green tracking-wider uppercase">
                ACOMPAÑAMIENTO DUMAX
              </span>
              <h2 className="text-h2 font-bold text-text-primary tracking-tight">
                Tecnología acompañada por personas.
              </h2>
              <p className="text-body text-text-secondary leading-relaxed max-w-xl">
                La tecnología es más efectiva cuando se combina con entendimiento operativo y soporte cercano en cada etapa de implementación.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-2">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="border-l-2 border-brand-green/40 pl-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-caption font-mono font-bold text-brand-green">
                      {item.number}
                    </span>
                    <h3 className="text-h4 font-bold text-text-primary">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-small text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default HomeSupport;

