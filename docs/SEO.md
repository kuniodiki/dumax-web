# DUMAX Web — SEO

## Objetivo

Construir una base SEO clara, escalable y compatible con la arquitectura del sitio.

## Temas principales

Temas iniciales:

```text
gestión de flotas
rastreo GPS
monitoreo GPS
telemetría vehicular
seguridad de flotas
control de combustible
mantenimiento de flotas
eficiencia de flota
software para flotas
integraciones GPS
API GPS
Web Services de telemetría
logística
monitoreo de transporte
```

Estas son áreas temáticas iniciales, no keywords definitivas.

La investigación formal de keywords se hará antes de producción.

## URLs

Usar URLs:

- cortas;
- descriptivas;
- en minúsculas;
- con guiones;
- estables.

Ejemplos:

```text
/soluciones
/soluciones/seguridad
/soluciones/seguridad/monitoreo-gps
/soluciones/eficiencia/ecodriving
/soluciones/tecnologia/api-webservices
/industrias/transporte-carga
```

## Metadata

Cada página indexable debe tener:

- title;
- description;
- canonical;
- Open Graph.

Usar Next.js Metadata API.

Ejemplo:

```ts
export const metadata = {
  title: "Soluciones para gestión y seguridad de flotas | DUMAX",
  description:
    "Conoce las soluciones DUMAX para seguridad, eficiencia, tecnología e integración de operaciones de flota.",
};
```

## Titles

Patrón recomendado:

```text
Tema principal | DUMAX
```

Ejemplos iniciales:

```text
DUMAX | Tecnología para gestión y seguridad de flotas
Soluciones para gestión y seguridad de flotas | DUMAX
Soluciones de seguridad para flotas | DUMAX
Monitoreo GPS para flotas | DUMAX
Control de combustible para flotas | DUMAX
Integraciones, APIs y Web Services para flotas | DUMAX
```

No considerar estos títulos como definitivos hasta la revisión SEO final.

## Heading hierarchy

Cada página debe tener un solo H1.

Estructura:

```text
H1
├── H2
│   ├── H3
│   └── H3
└── H2
```

No usar headings solo por tamaño visual.

## Internal linking

Relaciones recomendadas:

```text
Home
→ Soluciones

Soluciones
→ Categorías

Categorías
→ Soluciones individuales

Soluciones individuales
→ Soluciones relacionadas

Industrias
→ Soluciones relevantes

Recursos
→ Soluciones
```

Preferir anchors descriptivos.

## Breadcrumbs

Usar en páginas profundas.

Ejemplo:

```text
Inicio
>
Soluciones
>
Seguridad
>
Monitoreo GPS
```

## Sitemap

Producción debe incluir:

```text
/sitemap.xml
```

No incluir:

- páginas privadas;
- rutas de prueba;
- duplicados;
- staging.

## Robots

Producción debe incluir:

```text
/robots.txt
```

Evitar que staging o desarrollo se indexen por error.

## Canonicals

Cada página indexable debe resolver a una URL canónica.

Evitar duplicados por:

- parámetros;
- versiones de URL;
- trailing variants;
- HTTP/HTTPS;
- www/non-www.

## Structured Data

Evaluar según página:

```text
Organization
WebSite
BreadcrumbList
Article
FAQPage
Service
```

No usar Schema sin contenido visible que lo respalde.

## Imágenes

Usar:

- filenames descriptivos;
- alt text útil;
- dimensiones correctas;
- imágenes optimizadas;
- `next/image`.

## Contenido duplicado

No copiar párrafos completos entre:

- hubs;
- categorías;
- soluciones;
- industrias.

Cada página debe responder a una intención distinta.

## Industrias

Crear páginas individuales solo cuando exista contenido suficiente y diferenciado.

Ejemplo:

```text
/industrias/transporte-carga
```

Debe conectar problemas reales del sector con soluciones relevantes de DUMAX.

## Recursos

Futuro `/recursos` puede incluir:

- guías;
- artículos;
- glosario;
- contenido técnico;
- recursos de gestión de flotas.

No crear contenido genérico solo para aumentar volumen.

## SEO local

No crear páginas locales sin:

- presencia real;
- información validada;
- dirección aprobada;
- propósito comercial claro.

## Claims

SEO debe respetar completamente:

```text
docs/CONTENT_GUIDE.md
```

Nunca publicar claims no validados solo para posicionamiento.

## Prioridad inicial

```text
P0
/
 /soluciones
 /soluciones/seguridad
 /soluciones/eficiencia
 /soluciones/tecnologia

P1
soluciones individuales principales

P2
/industrias

P3
/nosotros
/accesorios
/casos-de-exito

P4
/recursos
```

## Definition of Done SEO

Antes de publicar una página:

- intención clara;
- H1 único;
- title único;
- description única;
- URL limpia;
- links internos;
- alt text cuando corresponda;
- canonical;
- responsive;
- contenido único;
- claims validados.