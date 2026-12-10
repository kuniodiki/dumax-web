"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/container";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

interface SolutionCategory {
  title: string;
  href?: string;
  items: { label: string; href: string }[];
}

const solutionCategories: SolutionCategory[] = [
  {
    title: "Seguridad",
    href: "/soluciones/seguridad",
    items: [
      { label: "Monitoreo GPS", href: "/soluciones/seguridad/monitoreo-gps" },
      { label: "Seguridad para carga", href: "/soluciones/seguridad/seguridad-carga" },
      { label: "Seguridad para operadores", href: "/soluciones/seguridad/seguridad-operadores" },
      { label: "Control de combustible", href: "/soluciones/seguridad/control-combustible" },
    ],
  },
  {
    title: "Eficiencia",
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
    title: "Tecnología",
    href: "/soluciones/tecnologia",
    items: [
      { label: "Integraciones", href: "/soluciones/tecnologia/integraciones" },
      { label: "APIs y Web Services", href: "/soluciones/tecnologia/api-webservices" },
      { label: "Desarrollo a la medida", href: "/soluciones/tecnologia/desarrollo-medida" },
      { label: "Reportes personalizados", href: "/soluciones/tecnologia/reportes-personalizados" },
    ],
  },
  {
    title: "Cumplimiento",
    href: "/soluciones/cumplimiento",
    items: [
      { label: "Soluciones de cumplimiento", href: "/soluciones/cumplimiento" },
    ],
  },
];

export function MegaMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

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

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      id="solutions-mega-menu"
      role="region"
      aria-label="Menú de Soluciones"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute left-0 top-full w-full border-b border-border-dark bg-surface-dark/95 backdrop-blur-md shadow-2xl transition-all duration-200 ease-out"
    >
      <Container className="py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {solutionCategories.map((category) => (
            <div key={category.title} className="space-y-3">
              <div className="border-b border-border-dark pb-2">
                {category.href ? (
                  <Link
                    href={category.href}
                    onClick={onClose}
                    className="text-eyebrow font-medium text-brand-green hover:brightness-110 focus-visible:outline-none focus-visible:underline"
                  >
                    {category.title} →
                  </Link>
                ) : (
                  <span className="text-eyebrow font-medium text-brand-green">
                    {category.title}
                  </span>
                )}
              </div>
              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="text-small block text-text-inverse-secondary transition-colors duration-150 hover:text-brand-green focus-visible:outline-none focus-visible:text-brand-green"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-border-dark pt-4 flex items-center justify-between">
          <Link
            href="/soluciones"
            onClick={onClose}
            className="text-small font-medium text-brand-green hover:underline focus-visible:outline-none"
          >
            Ver todas las soluciones DUMAX →
          </Link>
          <span className="text-label text-text-muted hidden sm:inline">
            Presione Esc para cerrar
          </span>
        </div>
      </Container>
    </div>
  );
}

export default MegaMenu;
