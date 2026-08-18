# DUMAX Web — Roadmap

## Fase 0 — Foundation

Estado: ✅ Completa

- Next.js
- React
- TypeScript
- App Router
- Tailwind
- Git
- Turbopack
- estructura base

## Fase 1 — Documentación y sistema visual

Estado: ✅ Completa

- AGENTS.md
- BLUEPRINT.md
- BRAND.md
- DESIGN_SYSTEM.md
- ARCHITECTURE.md
- CONTENT_GUIDE.md
- SEO.md
- ROADMAP.md

## Fase 2 — Navegación global

Estado: ✅ Completa

- Navbar
- MegaMenu
- Mobile Menu
- Footer

## Fase 3 — Homepage

Estado: ✅ Casi cerrada

Incluye:

- Hero
- DUMAX Lite real
- soluciones
- plataforma
- tecnología
- industrias
- hardware
- equipo DUMAX
- CTA final

Pendiente final:

- confirmar eliminación de HomeStats duplicado;
- QA desktop/mobile;
- lint;
- build;
- commit.

## Fase 4 — Sistema de contenido de soluciones

Estado: NEXT

Objetivo:

Definir estructura reutilizable antes de crear muchas páginas.

Crear:

```text
components/solutions/
content/solutions/
```

Validar:

- modelo de contenido;
- componentes reutilizables;
- rutas;
- related solutions;
- claims.

## Fase 5 — Hub `/soluciones`

Estado: Planeado

Estructura:

```text
Hero
Ecosistema DUMAX
4 pilares
Seguridad
Eficiencia
Tecnología
Hardware
Metodología consultiva
Industrias
Acompañamiento
CTA final
```

## Fase 6 — Categorías

Crear:

```text
/soluciones/seguridad
/soluciones/eficiencia
/soluciones/tecnologia
/soluciones/cumplimiento
```

Orden recomendado:

1. Seguridad
2. Eficiencia
3. Tecnología
4. Cumplimiento

Cumplimiento debe usar contenido conservador hasta validar normas.

## Fase 7 — Página piloto

Crear primero:

```text
/soluciones/seguridad/monitoreo-gps
```

Objetivo:

Validar patrón reutilizable para las demás soluciones.

Estructura prevista:

```text
Hero
Problemas
Capacidades
Cómo funciona
Hardware
Casos de uso
Relacionadas
CTA
```

## Fase 8 — Soluciones individuales

### Seguridad

```text
monitoreo-gps
seguridad-carga
seguridad-operadores
control-combustible
```

### Eficiencia

```text
ecodriving
mantenimiento-fleetrun
logistica-entregas
transporte-personal-nimbus
costos-operacion
eficiencia-flota
formularios-inspecciones
agricultura-hecterra
```

### Tecnología

```text
integraciones
api-webservices
desarrollo-medida
reportes-personalizados
```

### Cumplimiento

Crear después de validar contenido regulatorio.

## Fase 9 — Industrias

Crear:

```text
/industrias
```

Sectores iniciales:

- transporte de carga;
- logística y distribución;
- transporte de personal;
- construcción;
- servicios;
- agricultura.

Crear páginas individuales solo si existe contenido suficiente.

## Fase 10 — Hardware y accesorios

Crear:

```text
/accesorios
```

Posibles categorías:

- GPS;
- telemetría;
- remolques;
- combustible;
- video;
- temperatura;
- Driver ID;
- botón de pánico;
- puertas;
- inmovilización;
- presión de llantas;
- quinta rueda.

No convertir la web en catálogo de hardware.

## Fase 11 — Nosotros

Crear:

```text
/nosotros
```

Contenido:

- empresa;
- experiencia;
- equipo;
- tecnología;
- acompañamiento;
- métricas aprobadas;
- presencia aprobada.

HomeStats puede reutilizarse aquí.

## Fase 12 — Casos de éxito

Crear:

```text
/casos-de-exito
/casos-de-exito/[slug]
```

No publicar nombres ni datos de clientes sin autorización.

## Fase 13 — Recursos

Crear:

```text
/recursos
```

Contenido futuro:

- guías;
- artículos;
- glosario;
- recursos técnicos;
- gestión de flotas.

## Fase 14 — Conversión

Crear:

```text
/contacto
/solicitar-demo
```

Validar:

- formularios;
- privacidad;
- mensajes de éxito/error;
- integración aprobada.

## Fase 15 — Acceso clientes

Definir:

```text
/acceso-plataformas
```

o enlace directo a plataforma externa.

## Fase 16 — Legal

Crear:

```text
/aviso-privacidad
/terminos
```

Contenido sujeto a revisión legal.

## Fase 17 — SEO

Implementar:

- metadata;
- canonicals;
- sitemap;
- robots;
- Open Graph;
- breadcrumbs;
- structured data;
- internal linking.

## Fase 18 — Analytics

Configurar después de aprobación:

- page views;
- CTA clicks;
- form starts;
- form submissions;
- engagement por solución;
- engagement por industria.

## Fase 19 — Accessibility QA

Revisar:

- teclado;
- focus;
- headings;
- labels;
- alt text;
- contraste;
- responsive zoom;
- semantic HTML.

## Fase 20 — Performance QA

Revisar:

- Core Web Vitals;
- imágenes;
- fuentes;
- bundle;
- JavaScript;
- layout shifts;
- mobile performance.

## Fase 21 — Production

Checklist:

- dominio;
- DNS;
- HTTPS;
- variables de entorno;
- formularios;
- analytics;
- Search Console;
- sitemap;
- robots;
- metadata;
- redirects;
- favicon;
- legal;
- QA final.

## Regla de trabajo

Una vez que un bloque cumpla su Definition of Done:

```text
QA
↓
Commit
↓
Freeze
↓
Siguiente fase
```

Volver a bloques terminados solo por:

- bugs;
- cambios de negocio aprobados;
- problemas UX reales;
- nueva evidencia;
- problemas técnicos.