"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const solutionsAccordion = [
  {
    category: "Seguridad",
    href: "/soluciones/seguridad",
    items: [
      { label: "Monitoreo GPS", href: "/soluciones/seguridad/monitoreo-gps" },
      { label: "Seguridad para carga", href: "/soluciones/seguridad/seguridad-carga" },
      { label: "Seguridad para operadores", href: "/soluciones/seguridad/seguridad-operadores" },
      { label: "Control de combustible", href: "/soluciones/seguridad/control-combustible" },
    ],
  },
  {
    category: "Eficiencia",
    href: "/soluciones/eficiencia",
    items: [
      { label: "Ecodriving", href: "/soluciones/eficiencia/ecodriving" },
      { label: "Gestión de mantenimiento", href: "/soluciones/eficiencia/mantenimiento" },
      { label: "Logística y entregas", href: "/soluciones/eficiencia/logistica-entregas" },
      { label: "Transporte de personal", href: "/soluciones/eficiencia/transporte-personal" },
      { label: "Costos de operación", href: "/soluciones/eficiencia/costos-operacion" },
      { label: "Eficiencia de flota", href: "/soluciones/eficiencia/eficiencia-flota" },
      { label: "Formularios e inspecciones", href: "/soluciones/eficiencia/formularios-inspecciones" },
      { label: "Gestión agrícola", href: "/soluciones/eficiencia/gestion-agricola" },
    ],
  },
  {
    category: "Tecnología",
    href: "/soluciones/tecnologia",
    items: [
      { label: "Integraciones", href: "/soluciones/tecnologia/integraciones" },
      { label: "APIs y Web Services", href: "/soluciones/tecnologia/api-webservices" },
      { label: "Desarrollo a la medida", href: "/soluciones/tecnologia/desarrollo-medida" },
      { label: "Reportes personalizados", href: "/soluciones/tecnologia/reportes-personalizados" },
    ],
  },
  {
    category: "Cumplimiento",
    href: "/soluciones/cumplimiento",
    items: [
      { label: "Soluciones de cumplimiento", href: "/soluciones/cumplimiento" },
    ],
  },
];

const mainNavLinks = [
  { label: "Industrias", href: "/industrias" },
  { label: "Tecnología", href: "/soluciones/tecnologia" },
  { label: "Casos de éxito", href: "/casos-de-exito" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Recursos", href: "/recursos" },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [solutionsExpanded, setSolutionsExpanded] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-menu-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menú móvil de navegación"
      className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-brand-black/98 border-t border-border-dark lg:hidden"
    >
      <Container className="py-6 flex flex-col min-h-full justify-between gap-8">
        <div className="space-y-4">
          {/* Soluciones Accordion */}
          <div className="border-b border-border-dark pb-3">
            <button
              type="button"
              onClick={() => setSolutionsExpanded((prev) => !prev)}
              aria-expanded={solutionsExpanded}
              className="flex w-full items-center justify-between py-2 text-body-lg font-medium text-text-inverse hover:text-brand-green focus-visible:outline-none"
            >
              <span>Soluciones</span>
              <svg
                className={`h-5 w-5 text-text-inverse-secondary transition-transform duration-200 ${
                  solutionsExpanded ? "rotate-180 text-brand-green" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {solutionsExpanded && (
              <div className="mt-3 space-y-4 pl-3 border-l-2 border-border-dark">
                <Link
                  href="/soluciones"
                  onClick={onClose}
                  className="text-small font-medium text-brand-green block py-1"
                >
                  Ver todas las soluciones →
                </Link>

                {solutionsAccordion.map((group) => {
                  const isCatOpen = activeCategory === group.category;
                  return (
                    <div key={group.category} className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCategory((prev) =>
                            prev === group.category ? null : group.category
                          )
                        }
                        className="flex w-full items-center justify-between text-small font-medium text-text-inverse py-1"
                      >
                        <span className="text-brand-green">{group.category}</span>
                        <svg
                          className={`h-4 w-4 text-text-muted transition-transform duration-200 ${
                            isCatOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {isCatOpen && (
                        <ul className="space-y-2 pl-2">
                          {group.items.map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="text-small block text-text-inverse-secondary py-1 hover:text-brand-green"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Main Links */}
          {mainNavLinks.map((link) => (
            <div key={link.href} className="border-b border-border-dark pb-3">
              <Link
                href={link.href}
                onClick={onClose}
                className="block py-2 text-body-lg font-medium text-text-inverse hover:text-brand-green focus-visible:outline-none"
              >
                {link.label}
              </Link>
            </div>
          ))}

          {/* Entrar a plataforma */}
          <div className="pt-2">
            <Link
              href="/acceso-plataformas"
              onClick={onClose}
              className="text-body font-medium text-brand-green hover:underline block py-2"
            >
              Entrar a plataforma →
            </Link>
          </div>
        </div>

        {/* Bottom CTAs */}
        <div className="pt-6 border-t border-border-dark space-y-3">
          <Link href="/acceso-plataformas" onClick={onClose} className="block w-full">
            <Button variant="dark" size="large" className="w-full">
              Entrar a plataforma
            </Button>
          </Link>
          <Link href="/solicitar-demo" onClick={onClose} className="block w-full">
            <Button variant="primary" size="large" className="w-full">
              Solicitar demostración
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default MobileMenu;
