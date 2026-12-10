"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function Navbar() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHoverAtRef = useRef<number>(0);

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const closeMegaMenuImmediate = useCallback(() => {
    clearCloseTimeout();
    setIsMegaMenuOpen(false);
  }, [clearCloseTimeout]);

  const handleMegaMenuEnter = () => {
    clearCloseTimeout();
    if (!isMegaMenuOpen) {
      openedByHoverAtRef.current = Date.now();
      setIsMegaMenuOpen(true);
    }
  };

  const handleMegaMenuLeave = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 160);
  };

  const handleSolucionesClick = () => {
    clearCloseTimeout();
    if (isMegaMenuOpen && Date.now() - openedByHoverAtRef.current < 350) {
      return;
    }
    setIsMegaMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    return () => {
      clearCloseTimeout();
    };
  }, [clearCloseTimeout]);

  // Close mega menu on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        closeMegaMenuImmediate();
      }
    }
    if (isMegaMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMegaMenuOpen, closeMegaMenuImmediate]);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-border-dark bg-brand-black transition-colors"
    >
      <Container>
        <div className="flex h-18 sm:h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onMouseEnter={closeMegaMenuImmediate}
            onClick={() => {
              closeMegaMenuImmediate();
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black rounded-sm"
          >
            <Image
              src="/brand/Logotipo blanco.png"
              alt="DUMAX Smart Tracking"
              width={145}
              height={36}
              priority
              style={{ width: "auto" }}
              className="h-8 sm:h-9 object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {/* Soluciones MegaMenu Trigger */}
            <div
              className="relative py-2"
              onMouseEnter={handleMegaMenuEnter}
              onMouseLeave={handleMegaMenuLeave}
            >
              <button
                type="button"
                onClick={handleSolucionesClick}
                aria-expanded={isMegaMenuOpen}
                aria-controls="solutions-mega-menu"
                className={`flex items-center gap-1.5 text-small font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md py-1.5 px-2 ${
                  isMegaMenuOpen
                    ? "text-brand-green"
                    : "text-text-inverse hover:text-brand-green"
                }`}
              >
                <span>Soluciones</span>
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isMegaMenuOpen ? "rotate-180 text-brand-green" : "text-text-inverse-secondary"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <Link
              href="/industrias"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
              className="text-small font-medium text-text-inverse transition-colors duration-150 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md py-1.5 px-2"
            >
              Industrias
            </Link>

            <Link
              href="/soluciones/tecnologia"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
              className="text-small font-medium text-text-inverse transition-colors duration-150 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md py-1.5 px-2"
            >
              Tecnología
            </Link>

            <Link
              href="/casos-de-exito"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
              className="text-small font-medium text-text-inverse transition-colors duration-150 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md py-1.5 px-2"
            >
              Casos de éxito
            </Link>

            <Link
              href="/nosotros"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
              className="text-small font-medium text-text-inverse transition-colors duration-150 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md py-1.5 px-2"
            >
              Nosotros
            </Link>

            <Link
              href="/recursos"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
              className="text-small font-medium text-text-inverse transition-colors duration-150 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md py-1.5 px-2"
            >
              Recursos
            </Link>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/acceso-plataformas"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
            >
              <Button variant="dark" size="default">
                Entrar a plataforma
              </Button>
            </Link>

            <Link
              href="/solicitar-demo"
              onMouseEnter={closeMegaMenuImmediate}
              onClick={closeMegaMenuImmediate}
            >
              <Button variant="primary" size="default">
                Solicitar demo
              </Button>
            </Link>
          </div>

          {/* Mobile Quick Platform Link + Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              href="/acceso-plataformas"
              onClick={() => {
                closeMegaMenuImmediate();
                setIsMobileMenuOpen(false);
              }}
              className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg border border-border-dark bg-surface-dark px-3.5 text-small font-medium text-text-inverse hover:border-brand-green/40 hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
            >
              Entrar a plataforma
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu-drawer"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-dark bg-surface-dark text-text-inverse hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Desktop MegaMenu Dropdown */}
      <MegaMenu
        isOpen={isMegaMenuOpen}
        onClose={closeMegaMenuImmediate}
        onMouseEnter={handleMegaMenuEnter}
        onMouseLeave={handleMegaMenuLeave}
      />

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}

export default Navbar;
