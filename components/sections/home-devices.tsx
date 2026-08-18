import React from "react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/sections/section-header";

const devices = [
  {
    name: "ADPlus Dashcam",
    category: "Videotelemetría ADAS/DMS",
    image: "/devices/ADPLUS.png",
    description: "Cámara inteligente con visión dual para detección de fatiga, distracciones y evidencia en video.",
  },
  {
    name: "Eco5 Lite",
    category: "GPS Telemático",
    image: "/devices/ECO5LITE.jpg",
    description: "Dispositivo de alta precisión para ubicación en tiempo real, telemetría y monitoreo de flota.",
  },
  {
    name: "Pro5 Lite",
    category: "Telemetría Avanzada & CAN Bus",
    image: "/devices/PRO5LITE.jpg",
    description: "Integración directa con la computadora del vehículo para lectura de odómetro, combustible y fallas.",
  },
  {
    name: "GV310LAU",
    category: "Control Vehicular",
    image: "/devices/GV310LAU.webp",
    description: "Hardware telemático versátil con múltiples entradas/salidas para sensores y corte de motor.",
  },
  {
    name: "GL-300W Portátil",
    category: "Rastreo de Carga y Activos",
    image: "/devices/PORTÁTIL GL-300W.webp",
    description: "Dispositivo autónomo con batería recargable para rastreo encubierto de mercancías y paquetes.",
  },
  {
    name: "JM-LL301 Solar",
    category: "Seguridad para Remolques",
    image: "/devices/CONCOX JM-LL301.jpg",
    description: "Rastreador con panel solar y fijación magnética para cajas secas, tolvas y plataformas.",
  },
];

const hardwareCategories = [
  "Dispositivos GPS Telemáticos",
  "Cámaras de Videotelemetría",
  "Sensores de Combustible",
  "Sensores de Temperatura",
  "Sensores de Puertas y Enganche",
  "Botones de Pánico e Inmovilizadores",
];

export function HomeDevices() {
  return (
    <Section className="border-b border-border-light bg-surface-secondary">
      <Container>
        <SectionHeader
          eyebrow="HARDWARE Y SENSORES"
          title="La información comienza en el vehículo."
          description="Integramos dispositivos, sensores y accesorios para capturar información relevante de cada operación."
          alignment="left"
          theme="light"
          className="mb-12 sm:mb-16"
        />

        {/* Hardware Devices Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {devices.map((device) => (
            <div
              key={device.name}
              className="flex flex-col justify-between rounded-xl border border-border-light bg-surface-light p-6 transition-all duration-200 hover:border-brand-green/40 hover:shadow-md"
            >
              <div className="space-y-4">
                {/* Device Image Container */}
                <div className="relative flex h-48 w-full items-center justify-center rounded-lg bg-bg-muted p-4 border border-border-light/60">
                  <Image
                    src={device.image}
                    alt={device.name}
                    width={200}
                    height={160}
                    style={{ width: "auto", maxHeight: "150px" }}
                    className="object-contain"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-eyebrow text-text-muted font-medium block">
                    {device.category}
                  </span>
                  <h3 className="text-h4 font-bold text-text-primary">
                    {device.name}
                  </h3>
                  <p className="text-small text-text-secondary leading-relaxed pt-1">
                    {device.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ecosistema Capabilities Pills */}
        <div className="mt-12 rounded-xl border border-border-light bg-surface-light p-6">
          <span className="text-label font-bold text-text-primary block mb-3">
            Ecosistema de Sensores y Accesorios Compatibles:
          </span>
          <div className="flex flex-wrap gap-2.5">
            {hardwareCategories.map((cat) => (
              <span
                key={cat}
                className="rounded-lg bg-surface-secondary border border-border-light px-3.5 py-1.5 text-small text-text-secondary font-medium"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default HomeDevices;
