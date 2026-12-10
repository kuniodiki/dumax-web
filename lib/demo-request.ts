export const DEMO_SOLUTION_OPTIONS = [
  "Monitoreo GPS y ubicación en tiempo real",
  "Seguridad para carga y remolques",
  "Seguridad para operadores (cámaras ADAS / DMS)",
  "Control de combustible",
  "Eficiencia operativa y Ecodriving",
  "Gestión de mantenimiento",
  "Logística, rutas o transporte de personal",
  "Integraciones, APIs o desarrollo a la medida",
  "Diagnóstico integral / Varias soluciones",
] as const;

export type HasGpsProviderOption = "si" | "no";

export interface DemoRequestPayload {
  companyName: string;
  applicantName: string;
  phone: string;
  companyEmail: string;
  solutionInterest: string;
  hasCurrentGpsProvider: HasGpsProviderOption;
  websiteHoneypot?: string;
}

export interface DemoApiResponse {
  ok: boolean;
  deliveredViaServer: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof DemoRequestPayload, string>>;
}

export const DUMAX_CONTACT = {
  email: "Help@dumaxst.com",
  phoneDisplay: "811 454 55 38",
  phoneHref: "tel:+528114545538",
  whatsappDisplay: "81 1454 5538",
  whatsappE164: "528114545538",
  whatsappHref:
    "https://wa.me/528114545538?text=Hola%20DUMAX%2C%20me%20interesa%20solicitar%20informaci%C3%B3n%20y%20una%20demostraci%C3%B3n%20para%20nuestra%20flota.",
} as const;
