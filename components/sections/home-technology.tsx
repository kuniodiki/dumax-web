import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

const techCapabilities = [
  { title: "APIs & Web Services", desc: "Consumo y envío de datos telemáticos en tiempo real hacia tus plataformas." },
  { title: "Integración ERP", desc: "Conexión directa con SAP, Oracle, Microsoft Dynamics y sistemas contables." },
  { title: "Integración TMS & WMS", desc: "Sincronización de viajes, entregas, manifiestos y trazabilidad de pedidos." },
  { title: "Integración CRM", desc: "Visibilidad de estatus de unidades y servicios para atención a clientes." },
  { title: "Dashboards a la Medida", desc: "Vistas gerenciales personalizadas con KPIs operacionales específicos." },
  { title: "Reportes Personalizados", desc: "Automatización de reportes de consumo, velocidad, paradas y rendimiento." },
  { title: "Automatizaciones", desc: "Disparadores de eventos, alertas automáticas y webhooks operacionales." },
  { title: "Desarrollo Especializado", desc: "Ingeniería de software adaptada a requerimientos únicos de tu negocio." },
];

export function HomeTechnology() {
  return (
    <Section className="border-b border-border-light bg-surface-light">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left Column: Message */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-eyebrow text-text-secondary font-medium block">
                TECNOLOGÍA A TU MEDIDA
              </span>
              <h2 className="text-h2 font-bold text-text-primary">
                ¿Tu operación necesita algo que todavía no existe?{" "}
                <span className="text-text-primary underline decoration-brand-green decoration-4 underline-offset-4">
                  Lo desarrollamos.
                </span>
              </h2>
              <p className="text-body-lg text-text-secondary leading-relaxed pt-2">
                Integramos la información generada por dispositivos y plataformas con los sistemas de tu empresa y desarrollamos soluciones adaptadas a procesos específicos.
              </p>
            </div>

            <div className="pt-2">
              <Link href="/contacto">
                <Button variant="primary" size="large">
                  Hablar con nuestro equipo de tecnología
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Capabilities Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {techCapabilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-light bg-bg-muted p-5 space-y-1.5 transition-colors hover:border-brand-green/40"
                >
                  <h3 className="text-body font-bold text-text-primary">
                    {item.title}
                  </h3>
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

export default HomeTechnology;
