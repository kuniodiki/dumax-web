import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { DUMAX_CONTACT } from "@/lib/demo-request";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-brand-black text-text-inverse">
      <Container className="pt-16 pb-12 sm:pt-20 sm:pb-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Column 1: Brand / Description */}
          <div className="space-y-4 lg:col-span-1">
            <Link
              href="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm"
            >
              <Image
                src="/brand/Logotipo blanco.png"
                alt="DUMAX Smart Tracking"
                width={140}
                height={34}
                style={{ width: "auto" }}
                className="h-8 object-contain"
              />
            </Link>
            <p className="text-small text-text-inverse-secondary leading-relaxed max-w-xs">
              Tecnología para conectar, proteger y optimizar operaciones de flota.
            </p>
            <div className="space-y-1.5 pt-2 text-small text-text-inverse-secondary">
              <a
                href={`mailto:${DUMAX_CONTACT.email}`}
                className="block hover:text-brand-green transition-colors"
              >
                {DUMAX_CONTACT.email}
              </a>
              <a
                href={DUMAX_CONTACT.phoneHref}
                className="block hover:text-brand-green transition-colors"
              >
                Llamadas: {DUMAX_CONTACT.phoneDisplay}
              </a>
              <a
                href={DUMAX_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-brand-green transition-colors"
              >
                WhatsApp: {DUMAX_CONTACT.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Column 2: Soluciones */}
          <div className="space-y-3">
            <h3 className="text-label uppercase tracking-wider text-brand-green font-medium">
              Soluciones
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/soluciones/seguridad"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Seguridad
                </Link>
              </li>
              <li>
                <Link
                  href="/soluciones/eficiencia"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Eficiencia
                </Link>
              </li>
              <li>
                <Link
                  href="/soluciones/cumplimiento"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Cumplimiento
                </Link>
              </li>
              <li>
                <Link
                  href="/soluciones/tecnologia"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Tecnología
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Empresa */}
          <div className="space-y-3">
            <h3 className="text-label uppercase tracking-wider text-brand-green font-medium">
              Empresa
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/nosotros"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/casos-de-exito"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Casos de éxito
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Recursos */}
          <div className="space-y-3">
            <h3 className="text-label uppercase tracking-wider text-brand-green font-medium">
              Recursos
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/recursos"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Recursos
                </Link>
              </li>
              <li>
                <Link
                  href="/recursos/preguntas-frecuentes"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Acceso */}
          <div className="space-y-3">
            <h3 className="text-label uppercase tracking-wider text-brand-green font-medium">
              Acceso
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/acceso-plataformas"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Entrar a plataforma
                </Link>
              </li>
              <li>
                <Link
                  href="/solicitar-demo"
                  className="text-small text-text-inverse-secondary transition-colors hover:text-brand-green focus-visible:outline-none"
                >
                  Solicitar demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Section */}
        <div className="mt-12 border-t border-border-dark pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-small text-text-muted">
          <p>© {currentYear} DUMAX. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/aviso-privacidad"
              className="hover:text-text-inverse transition-colors focus-visible:outline-none"
            >
              Aviso de privacidad
            </Link>
            <Link
              href="/terminos"
              className="hover:text-text-inverse transition-colors focus-visible:outline-none"
            >
              Términos
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
