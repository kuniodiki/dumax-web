# DUMAX Web — Architecture

## Stack
- Next.js 16
- React 19
- TypeScript
- App Router
- Tailwind CSS v4
- npm
- Turbopack
- Git
- Deploy objetivo: Vercel

## Principios
- Usar App Router.
- TypeScript estricto.
- Server Components por defecto.
- Usar `"use client"` solo cuando sea necesario.
- Evitar dependencias innecesarias.
- Reutilizar componentes y evitar duplicar JSX.
- Mantener responsive, accesibilidad y SEO desde el inicio.
- No exponer secretos ni datos sensibles.

## Estructura principal

```text
dumax-web/
├── app/
├── components/
│   ├── layout/
│   ├── sections/
│   ├── solutions/
│   ├── forms/
│   └── ui/
├── content/
│   ├── solutions/
│   ├── industries/
│   └── company/
├── lib/
├── public/
├── docs/
└── tests/
```

## Arquitectura de páginas

Las páginas deben componerse con secciones reutilizables.

Ejemplo:

```tsx
export default function Page() {
  return (
    <>
      <Hero />
      <MainSection />
      <SecondarySection />
      <FinalCTA />
    </>
  );
}
```

Evitar páginas completas dentro de un único componente grande.

## Soluciones

Rutas previstas:

```text
/soluciones
/soluciones/seguridad
/soluciones/eficiencia
/soluciones/tecnologia
/soluciones/cumplimiento
```

Subrutas:

```text
/soluciones/seguridad/monitoreo-gps
/soluciones/seguridad/seguridad-carga
/soluciones/seguridad/seguridad-operadores
/soluciones/seguridad/control-combustible

/soluciones/eficiencia/ecodriving
/soluciones/eficiencia/mantenimiento-fleetrun
/soluciones/eficiencia/logistica-entregas
/soluciones/eficiencia/transporte-personal-nimbus
/soluciones/eficiencia/costos-operacion
/soluciones/eficiencia/eficiencia-flota
/soluciones/eficiencia/formularios-inspecciones
/soluciones/eficiencia/agricultura-hecterra

/soluciones/tecnologia/integraciones
/soluciones/tecnologia/api-webservices
/soluciones/tecnologia/desarrollo-medida
/soluciones/tecnologia/reportes-personalizados
```

## Componentes reutilizables para soluciones

```text
components/solutions/
├── solution-hero.tsx
├── solution-problems.tsx
├── solution-capabilities.tsx
├── solution-how-it-works.tsx
├── solution-hardware.tsx
├── solution-related.tsx
└── solution-cta.tsx
```

Antes de construir todas las páginas individuales, validar primero una página piloto:

```text
/soluciones/seguridad/monitoreo-gps
```

## Contenido estructurado

Cuando varias páginas compartan estructura, separar contenido de presentación.

Ejemplo:

```text
content/solutions/
├── monitoreo-gps.ts
├── seguridad-carga.ts
├── ecodriving.ts
└── ...
```

## Imágenes

Prioridad:

1. Fotografías reales de DUMAX.
2. Screenshots reales anonimizados.
3. Dispositivos reales.
4. Gráficos propios.
5. Stock solo cuando sea necesario.

No publicar información sensible de clientes.

## Responsive

Cada página debe validarse en:

- Mobile
- Tablet
- Desktop

Evitar overflow, anchos fijos innecesarios y layouts exclusivos de desktop.

## Accesibilidad

Mantener:

- HTML semántico.
- Un H1 principal por página.
- Navegación con teclado.
- Focus visible.
- Alt text útil.
- Buen contraste.
- Formularios con labels.

## Performance

Preferir:

- `next/image`
- Server Components
- imágenes optimizadas
- JavaScript mínimo
- lazy loading bajo el fold

## QA técnico

Antes de cerrar cada bloque:

```powershell
npm run lint
npm run build
```

También revisar:

- consola sin errores;
- responsive;
- links;
- TypeScript;
- privacidad;
- claims comerciales.

## Git

Antes de trabajar:

```powershell
git status
git branch
```

Al finalizar un bloque validado:

```powershell
git add .
git commit -m "type: description"
```

## Definition of Done

Una página está terminada cuando:

- funciona en mobile, tablet y desktop;
- no tiene errores de consola;
- lint pasa;
- build pasa;
- links funcionan;
- no expone información sensible;
- no contiene claims no aprobados;
- respeta arquitectura, diseño y contenido del proyecto.