import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section className="bg-bg-dark text-text-inverse py-20 sm:py-28 border-b border-border-dark min-h-[70vh] flex items-center">
      <Container>
        <div className="max-w-2xl space-y-6">
          <span className="text-eyebrow text-brand-green font-semibold tracking-wider block">
            PORTAL CORPORATIVO DUMAX
          </span>
          <h1 className="text-h1 sm:text-display font-black tracking-tight text-text-inverse">
            Página no disponible o en actualización.
          </h1>
          <p className="text-body-lg text-text-inverse-secondary leading-relaxed">
            Hemos renovado nuestro sitio web corporativo. Si buscabas ingresar a tu cuenta de monitoreo o consultar nuestras soluciones de telemetría y gestión de flotas, utiliza los accesos directos a continuación.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <Link href="/acceso-plataformas">
              <Button variant="primary" size="large" className="w-full sm:w-auto">
                Entrar a plataforma
              </Button>
            </Link>
            <Link href="/soluciones">
              <Button variant="dark" size="large" className="w-full sm:w-auto">
                Explorar soluciones
              </Button>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-4 py-3 text-small font-medium text-text-inverse-secondary hover:text-brand-green transition-colors"
            >
              Ir al inicio →
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
