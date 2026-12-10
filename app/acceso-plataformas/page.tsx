import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Acceso a plataformas | DUMAX",
  description:
    "Selecciona tu plataforma DUMAX (DUMAX Premium, DUMAX Pro o DUMAX Lite) para iniciar sesión y gestionar tu operación de flota.",
  alternates: {
    canonical: "/acceso-plataformas",
  },
  openGraph: {
    title: "Acceso a plataformas | DUMAX",
    description:
      "Portal de acceso para clientes DUMAX: ingresa a DUMAX Premium, DUMAX Pro o DUMAX Lite.",
    url: "/acceso-plataformas",
    type: "website",
  },
};

interface PlatformOption {
  id: string;
  badge: string;
  name: string;
  hostLabel: string;
  href: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

const platforms: PlatformOption[] = [
  {
    id: "dumax-premium",
    badge: "TELEMETRÍA Y GESTIÓN AVANZADA",
    name: "DUMAX Premium",
    hostLabel: "gps.dumaxst.com",
    href: "https://gps.dumaxst.com/",
    description:
      "Plataforma avanzada para monitoreo integral, telemetría especializada, analítica operativa y control de flotas empresariales.",
    highlights: [
      "Monitoreo y telemetría avanzada",
      "Sensores, eventos y reglas operativas",
      "Reportes ejecutivos y módulos especializados",
    ],
    featured: true,
  },
  {
    id: "dumax-pro",
    badge: "GESTIÓN OPERATIVA DE FLOTA",
    name: "DUMAX Pro",
    hostLabel: "gps2.dumaxst.com",
    href: "https://gps2.dumaxst.com/new/?login=1",
    description:
      "Plataforma de seguimiento y administración operativa con visibilidad de rutas, alertas, sensores compatibles y reportes.",
    highlights: [
      "Ubicación, recorridos e historial",
      "Geocercas, alertas y notificaciones",
      "Reportes operativos y seguimiento de unidades",
    ],
  },
  {
    id: "dumax-lite",
    badge: "RASTREO Y VISIBILIDAD ESENCIAL",
    name: "DUMAX Lite",
    hostLabel: "app.dumaxst.com",
    href: "https://app.dumaxst.com/",
    description:
      "Plataforma DUMAX para ubicación vehicular en mapa, consulta de recorridos, geocercas, eventos de velocidad y control diario.",
    highlights: [
      "Ubicación en tiempo real e historial",
      "Geocercas y puntos de interés",
      "Eventos, kilometraje y reportes básicos",
    ],
  },
];

export default function AccesoPlataformasPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-muted">
      {/* Hero Header (DUMAX Dark) */}
      <Section className="bg-bg-dark text-text-inverse pt-14 pb-16 sm:pt-18 sm:pb-20 border-b border-border-dark">
        <Container>
          <div className="max-w-3xl space-y-4">
            <span className="text-eyebrow text-brand-green font-medium tracking-wider block">
              ACCESO A CLIENTES DUMAX
            </span>
            <h1 className="text-h1 sm:text-display font-black tracking-tight text-text-inverse">
              Selecciona tu plataforma.
            </h1>
            <p className="text-body-lg text-text-inverse-secondary max-w-2xl leading-relaxed">
              Elige la plataforma asignada a tu cuenta para iniciar sesión con tus credenciales habituales.
            </p>
          </div>
        </Container>
      </Section>

      {/* Platform Selector Cards (DUMAX Light) */}
      <Section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {platforms.map((platform) => (
              <article
                key={platform.id}
                className={`rounded-2xl bg-surface-light p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 shadow-sm ${
                  platform.featured
                    ? "border-2 border-brand-black hover:border-brand-green"
                    : "border border-border-light hover:border-brand-black/40"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-eyebrow text-text-muted font-semibold">
                      {platform.badge}
                    </span>
                    <span className="rounded-md bg-surface-secondary px-2.5 py-1 text-[12px] font-mono text-text-secondary border border-border-light">
                      {platform.hostLabel}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="text-h3 font-bold text-text-primary">
                      {platform.name}
                    </h2>
                    <p className="text-small sm:text-body text-text-secondary leading-relaxed">
                      {platform.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t border-border-light">
                    {platform.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-small text-text-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-green shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6">
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-[10px] font-medium text-[15px] transition-all duration-200 ease-out select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 bg-brand-black text-text-inverse hover:bg-brand-charcoal border border-transparent"
                  >
                    <span>Entrar a {platform.name}</span>
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 text-brand-green shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Security & Support Note */}
          <div className="mt-10 rounded-xl border border-border-light bg-surface-light p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-small font-semibold text-text-primary">
                Acceso directo y seguro a los portales oficiales de monitoreo DUMAX
              </p>
              <p className="text-small text-text-secondary">
                Cada enlace abre la plataforma correspondiente en una nueva pestaña. Este sitio informativo no solicita ni almacena tus contraseñas de acceso.
              </p>
            </div>
            <Link href="/soluciones" className="shrink-0">
              <Button variant="secondary" size="default" className="w-full sm:w-auto">
                Explorar soluciones
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
