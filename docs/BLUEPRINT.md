# DUMAX Web — Blueprint v1

**Versión:** 1.0
**Objetivo:** reconstrucción completa del sitio corporativo de DUMAX
**Tipo de proyecto:** sitio web corporativo B2B + generación de prospectos
**IDE principal:** Google Antigravity
**Arquitectura propuesta:** Next.js + TypeScript
**Repositorio:** GitHub
**Deploy recomendado:** Vercel

---

# 1. Visión del proyecto

La nueva web de DUMAX no debe funcionar como un folleto digital de GPS.

Debe posicionar a DUMAX como una empresa mexicana de **tecnología aplicada a seguridad, telemetría, eficiencia operativa y gestión inteligente de flotas**.

La experiencia debe comunicar tres ideas en pocos segundos:

1. DUMAX tiene capacidad operativa y experiencia.
2. DUMAX resuelve problemas mucho más amplios que la ubicación GPS.
3. DUMAX puede adaptar tecnología a la operación específica de cada empresa.

La página deberá estar diseñada principalmente para generar:

* solicitudes de demostración;
* contactos comerciales;
* conversaciones vía WhatsApp;
* solicitudes de diagnóstico de flotilla;
* oportunidades empresariales;
* posicionamiento orgánico en Google;
* credibilidad ante empresas medianas y grandes.

---

# 2. Posicionamiento principal

## Concepto de marca web

**Tecnología para tener el control total de tu operación.**

DUMAX integra vehículos, operadores, carga, sensores, telemetría y datos para crear operaciones más seguras, eficientes y conectadas.

## Mensaje principal

### Control total de tu operación.

**Seguridad, telemetría e inteligencia para tu flota.**

DUMAX conecta vehículos, operadores, carga y datos para reducir riesgos, controlar costos y tomar mejores decisiones.

### CTA primario

**Solicitar una demostración**

### CTA secundario

**Explorar soluciones**

---

# 3. Objetivos de negocio de la web

## Primarios

* generar leads B2B;
* mejorar percepción de marca;
* explicar claramente el portafolio DUMAX;
* diferenciar DUMAX de empresas que únicamente comercializan GPS;
* respaldar al equipo comercial durante procesos de venta;
* proporcionar landing pages específicas para campañas de marketing;
* captar tráfico orgánico mediante SEO.

## Secundarios

* servir como centro de información para clientes;
* publicar casos de éxito;
* mostrar capacidades de integración;
* mostrar cobertura y experiencia;
* proporcionar acceso rápido a plataformas;
* publicar recursos comerciales y técnicos.

---

# 4. Audiencias principales

## 4.1 Gerencia y dirección

Busca:

* control;
* reducción de riesgo;
* retorno de inversión;
* reducción de costos;
* trazabilidad;
* información ejecutiva.

## 4.2 Logística y operaciones

Busca:

* rutas;
* alertas;
* geocercas;
* tiempos muertos;
* cumplimiento;
* monitoreo;
* reportes.

## 4.3 Seguridad patrimonial

Busca:

* ubicación;
* reacción ante incidentes;
* bloqueo;
* botón de pánico;
* rastreo de carga;
* evidencia;
* videotelemetría.

## 4.4 Mantenimiento

Busca:

* mantenimiento preventivo;
* kilometraje;
* horas de motor;
* fallas;
* costos.

## 4.5 Finanzas

Busca:

* combustible;
* costo por kilómetro;
* eficiencia;
* gastos;
* TCO;
* rentabilidad.

## 4.6 Tecnología / TI

Busca:

* API;
* web services;
* integración ERP;
* integración TMS;
* CRM;
* automatización;
* desarrollo personalizado.

---

# 5. Arquitectura principal del sitio

```text
/
├── soluciones/
│   ├── seguridad/
│   │   ├── monitoreo-gps/
│   │   ├── seguridad-carga/
│   │   ├── seguridad-operadores/
│   │   └── control-combustible/
│   │
│   ├── eficiencia/
│   │   ├── ecodriving/
│   │   ├── mantenimiento/
│   │   ├── logistica-entregas/
│   │   ├── transporte-personal/
│   │   ├── costos-operacion/
│   │   ├── eficiencia-flota/
│   │   ├── formularios-inspecciones/
│   │   └── gestion-agricola/
│   │
│   ├── cumplimiento/
│   │
│   └── tecnologia/
│       ├── integraciones/
│       ├── api-webservices/
│       ├── desarrollo-medida/
│       └── reportes-personalizados/
│
├── industrias/
│   ├── transporte-logistica/
│   ├── cadena-frio/
│   ├── distribucion/
│   ├── construccion/
│   ├── agricultura/
│   └── transporte-personal/
│
├── accesorios/
│
├── casos-de-exito/
│
├── nosotros/
│
├── recursos/
│   ├── blog/
│   ├── guias/
│   └── preguntas-frecuentes/
│
├── contacto/
│
├── solicitar-demo/
│
├── acceso-plataformas/
│
├── aviso-privacidad/
└── terminos/
```

---

# 6. Navegación principal

## Desktop

**Logo DUMAX**

Soluciones ▾
Industrias ▾
Tecnología
Casos de éxito
Nosotros
Recursos

**Acceso clientes**

**[Solicitar demo]**

---

# 7. Megamenú: Soluciones

En lugar de un menú desplegable pequeño, utilizar un megamenú.

## SEGURIDAD

* Monitoreo GPS
* Seguridad para carga
* Seguridad para operadores
* Control de combustible

## EFICIENCIA

* Ecodriving
* Mantenimiento
* Logística
* Costos de operación
* Eficiencia de flota
* Formularios
* Transporte de personal
* Agricultura

## TECNOLOGÍA

* APIs
* Web services
* Integraciones
* Desarrollo a la medida
* Reportes personalizados

## CUMPLIMIENTO

* Evidencia operativa
* Inspecciones
* Trazabilidad
* Reportes auditables

---

# 8. Página HOME

Ruta:

```text
/
```

## Sección 1 — Hero

### H1

**Control total de tu operación.**

### H2 / supporting copy

Seguridad, telemetría e inteligencia para conectar vehículos, operadores, carga y datos en una sola operación.

### CTAs

**Solicitar una demostración**

**Explorar soluciones**

### Visual

Evitar una fotografía genérica de “camión en carretera”.

Utilizar:

* tractocamión o flotilla real;
* interfaz tecnológica;
* mapa;
* indicadores;
* ubicación GPS;
* alertas;
* elementos de telemetría.

Debe sentirse como una empresa tecnológica aplicada a transporte.

---

# 9. HOME — prueba de escala

Mostrar inmediatamente:

**+20,000**
Dispositivos instalados

**1,398**
Clientes

**+10 años**
de experiencia

**Cobertura nacional**

Las primeras tres cifras proceden de la presentación corporativa actual de DUMAX.

---

# 10. HOME — propuesta de valor

## Título

**Mucho más que rastreo GPS**

### Seguridad

Protege vehículos, carga, operadores y combustible.

→ Conocer soluciones de seguridad

### Eficiencia

Reduce tiempos muertos, costos y kilómetros improductivos.

→ Optimizar mi operación

### Cumplimiento

Genera trazabilidad, evidencia y procesos auditables.

→ Conocer soluciones

### Tecnología

Integra información de tu flotilla con los sistemas de tu empresa.

→ Integrar DUMAX

Esta clasificación replica los cuatro grandes grupos actuales del portafolio DUMAX: seguridad, eficiencia, normativas y TI.

---

# 11. HOME — problemas que resolvemos

## Título

**Tu operación genera miles de datos. Nosotros los convertimos en decisiones.**

Cards:

### No sabes dónde están tus unidades

Monitoreo y ubicación en tiempo real.

### Tienes desvíos o movimientos no autorizados

Reglas, geocercas y alertas automáticas.

### Tienes pérdidas de combustible

Medición, cargas, descargas y detección de anomalías.

### Tus operadores conducen de forma riesgosa

Ecodriving, ADAS, DMS y evidencia de eventos.

### Tus unidades pasan demasiado tiempo detenidas

Análisis de productividad y ralentí.

### Tus mantenimientos se realizan tarde

Mantenimiento preventivo basado en kilometraje y horas de motor.

---

# 12. HOME — plataforma

## Título

**Toda tu operación en una sola vista**

Mostrar mockup de dashboard.

Indicadores visuales:

* unidades activas;
* unidades detenidas;
* alertas;
* rutas;
* geocercas;
* velocidad;
* mantenimiento;
* combustible;
* rendimiento;
* eventos.

CTA:

**Solicitar demostración**

---

# 13. HOME — desarrollo a la medida

Esta sección debe ser uno de los principales diferenciadores.

## Título

**¿Tu operación necesita algo que todavía no existe?**

## Subtítulo

**Lo desarrollamos.**

DUMAX puede integrar la información generada por los dispositivos con herramientas internas de cada empresa y desarrollar soluciones adaptadas a procesos específicos.

La propuesta actual de DUMAX ya contempla desarrollo a la medida, integraciones, web services, APIs, ERP, CRM y automatización.

### Capacidades

* API;
* web services;
* integración ERP;
* integración CRM;
* integración TMS;
* dashboards;
* reportes personalizados;
* automatizaciones;
* desarrollos especializados.

CTA:

**Hablar con nuestro equipo de tecnología**

---

# 14. HOME — industrias

## Título

**Tecnología adaptable a cada operación**

Cards:

### Transporte y logística

### Distribución

### Cadena de frío

### Construcción

### Agricultura

### Transporte de personal

Cada card enlaza a una landing específica.

---

# 15. HOME — accesorios

Mostrar visualmente algunos componentes.

* GPS telemático
* GPS para remolque
* botón de pánico
* inmovilizador
* sensor de puertas
* sensor de combustible
* sensor de temperatura
* sensor de quinta rueda
* TPMS
* cámaras ADAS/DMS
* identificación de conductor
* audio en cabina

El material corporativo actual incluye este ecosistema de accesorios y sensores.

CTA:

**Ver accesorios**

---

# 16. HOME — acompañamiento DUMAX

## Título

**Tecnología acompañada por personas**

Mostrar 4 pilares:

### Consultoría

Configuración basada en la operación real del cliente.

### Capacitación

Adopción y aprovechamiento de las herramientas.

### Soporte

Acompañamiento operativo.

### Tecnología

Integraciones y soluciones personalizadas.

---

# 17. HOME — clientes

## Título

**Empresas que confían en DUMAX**

Carrusel o mosaico de logos.

Importante:

No utilizar logotipos de clientes sin autorización comercial.

---

# 18. HOME — CTA final

Background tecnológico.

## Título

**Descubre cuánto control puedes tener sobre tu operación.**

CTA principal:

**Solicitar una demostración**

CTA secundario:

**Hablar con un especialista**

---

# 19. Soluciones — página principal

Ruta:

```text
/soluciones
```

## Hero

**Una solución para cada parte de tu operación**

Explicar los cuatro ecosistemas:

### Seguridad

### Eficiencia

### Cumplimiento

### Tecnología

Cada uno tendrá su landing.

---

# 20. Seguridad

Ruta:

```text
/soluciones/seguridad
```

## Hero

**Protege lo que mueve tu negocio**

Subcategorías:

* vehículos;
* carga;
* operadores;
* combustible.

---

# 21. Monitoreo GPS

Ruta:

```text
/soluciones/seguridad/monitoreo-gps
```

## Problema

No saber con precisión dónde están los activos.

## Solución DUMAX

Visibilidad en tiempo real.

## Funcionalidades

* ubicación;
* movimiento;
* velocidad;
* rutas;
* geocercas;
* historial;
* alertas;
* desconexiones;
* bloqueo;
* pánico;
* notificaciones.

## CTA

**Quiero monitorear mi flotilla**

---

# 22. Seguridad para carga

Ruta:

```text
/soluciones/seguridad/seguridad-carga
```

Enfoque:

* cajas;
* remolques;
* pipas;
* plataformas;
* mercancía.

Características:

* dispositivo independiente;
* batería de respaldo;
* movimientos;
* geocercas;
* apertura;
* historial;
* alertas;
* monitoreo.

---

# 23. Seguridad para operadores

Ruta:

```text
/soluciones/seguridad/seguridad-operadores
```

Características:

* ADAS;
* DMS;
* cámara;
* videoclips;
* doble vista;
* botón de emergencia;
* geolocalización;
* evidencia;
* eventos;
* audio.

---

# 24. Control de combustible

Ruta:

```text
/soluciones/seguridad/control-combustible
```

## Mensaje

**Cada litro cuenta.**

Mostrar:

* nivel;
* cargas;
* descargas;
* consumo;
* rendimiento;
* anomalías;
* auditoría.

---

# 25. Eficiencia

Ruta:

```text
/soluciones/eficiencia
```

## Hero

**Haz más con cada vehículo, cada ruta y cada litro.**

Módulos:

* Ecodriving
* Gestión de mantenimiento
* Logística y entregas
* Transporte de personal
* Costos de operación
* Eficiencia de flota
* Formularios
* Gestión agrícola

Todos esos módulos aparecen actualmente en el portafolio de eficiencia.

---

# 26. Plantilla estándar para páginas de producto

Todas las páginas específicas deberán compartir estructura.

```text
HERO
↓
PROBLEMA
↓
SOLUCIÓN
↓
BENEFICIOS
↓
FUNCIONALIDADES
↓
CÓMO FUNCIONA
↓
CASO DE USO
↓
INTEGRACIONES
↓
PREGUNTAS FRECUENTES
↓
CTA
```

Esto permitirá consistencia y simplificará mantenimiento.

---

# 27. Tecnología

Ruta:

```text
/soluciones/tecnologia
```

## Hero

**Conecta DUMAX con toda tu operación**

### Integraciones

Conexión con:

* ERP;
* TMS;
* CRM;
* software interno.

### APIs

Consumo programático de información generada por dispositivos.

### Web services

Intercambio automático de información.

### Automatización

Alertas, procesos, reglas y reportes.

### Desarrollo personalizado

Funciones y soluciones específicas.

CTA:

**Hablar con ingeniería**

---

# 28. Cumplimiento

Ruta:

```text
/soluciones/cumplimiento
```

El sitio NO debe publicar todavía nombres o afirmaciones regulatorias que no hayan sido revisadas formalmente.

El propio material actual marca algunas normas como “pendiente de investigar”, por lo que esas referencias deberán quedar fuera de producción hasta validar su alcance.

La página inicialmente hablará de:

* trazabilidad;
* evidencia digital;
* inspecciones;
* registros;
* reportes;
* cumplimiento operativo;
* auditoría.

---

# 29. Industrias

Ruta:

```text
/industrias
```

Landing inicial:

**Tecnología adaptada a la forma en que opera tu empresa**

Cada industria debe explicar DUMAX desde sus problemas y no desde productos.

---

# 30. Transporte y logística

Problemas:

* robos;
* rutas;
* retrasos;
* combustible;
* mantenimiento;
* operadores;
* entregas.

Soluciones:

* GPS;
* seguridad;
* combustible;
* Logística y entregas;
* Ecodriving;
* mantenimiento.

---

# 31. Cadena de frío

Problemas:

* pérdida de temperatura;
* producto dañado;
* rutas;
* apertura de puertas.

Soluciones:

* monitoreo de temperatura;
* alertas;
* GPS;
* sensores de puertas;
* trazabilidad.

---

# 32. Construcción

Problemas:

* maquinaria improductiva;
* activos fuera de ubicación;
* combustible;
* mantenimiento.

---

# 33. Agricultura

Problemas:

* superficie trabajada;
* maquinaria;
* combustible;
* horas;
* labores.

Solución destacada:

Gestión agrícola.

---

# 34. Transporte de personal

Problemas:

* retrasos;
* rutas;
* paradas;
* información al pasajero.

Solución destacada:

Transporte de personal.

---

# 35. Nosotros

Ruta:

```text
/nosotros
```

## Hero

**Tecnología mexicana para operaciones que no pueden detenerse**

Secciones:

### Nuestra historia

+10 años de experiencia.

### Qué hacemos

Soluciones tecnológicas para vehículos, flotas y activos.

### Nuestro alcance

Cifras corporativas.

### Nuestro equipo

* operaciones;
* monitoreo;
* ingeniería;
* customer success;
* comercial.

### Innovación

Equipo de tecnología y desarrollo.

### Cobertura

Mapa de México.

---

# 36. Casos de éxito

Ruta:

```text
/casos-de-exito
```

Esta página será particularmente poderosa para ventas.

Cada caso deberá responder:

```text
CLIENTE
INDUSTRIA
PROBLEMA
SOLUCIÓN
IMPLEMENTACIÓN
RESULTADO
TECNOLOGÍA UTILIZADA
```

Ejemplo conceptual:

**Reducción de consumo de combustible en flotilla de transporte**

No publicar números inventados.

Todo dato de ahorro deberá contar con evidencia.

---

# 37. Recursos

Ruta:

```text
/recursos
```

Inicialmente:

### Blog

### Guías

### Preguntas frecuentes

Posibles artículos:

* Cómo elegir un GPS para flotillas
* Qué es una geocerca
* Cómo reducir ralentí
* Cómo monitorear combustible
* Qué es Ecodriving
* GPS para remolques
* Telemetría para transporte
* Cómo prevenir pérdidas de combustible
* Qué es ADAS
* Qué es DMS

Esto ayudará principalmente al SEO.

---

# 38. Contacto

Ruta:

```text
/contacto
```

Formulario:

```text
Nombre
Empresa
Correo empresarial
Teléfono
Número aproximado de unidades
¿Qué necesitas resolver?
Mensaje
```

CTA:

**Hablar con DUMAX**

También:

* WhatsApp;
* teléfono;
* correo;
* oficinas.

---

# 39. Solicitar demostración

Ruta:

```text
/solicitar-demo
```

No utilizar el mismo formulario de contacto.

Debe ser de intención comercial.

Campos:

```text
Nombre
Apellido
Empresa
Cargo
Correo
Teléfono
Número de unidades

¿Qué deseas mejorar?

[ ] Seguridad
[ ] Rastreo
[ ] Combustible
[ ] Operadores
[ ] Mantenimiento
[ ] Logística
[ ] Integraciones
[ ] Otro
```

---

# 40. Acceso a plataformas

Ruta:

```text
/acceso-plataformas
```

Página sencilla.

Cards de acceso a las plataformas vigentes.

El sitio corporativo no debe almacenar credenciales ni replicar plataformas de terceros.

---

# 41. Footer

Columnas:

## DUMAX

Breve descripción.

## Soluciones

Seguridad
Eficiencia
Cumplimiento
Tecnología

## Empresa

Nosotros
Casos de éxito
Contacto

## Recursos

Blog
Preguntas frecuentes

## Legal

Aviso de privacidad
Términos

## Contacto

Correo
Teléfono
WhatsApp

Redes sociales.

---

# 42. Diseño visual

La web debe evitar apariencia:

* WordPress genérica;
* empresa pequeña de GPS;
* catálogo técnico antiguo;
* exceso de fotografías de stock;
* bloques enormes de texto;
* carruseles innecesarios.

Debe sentirse cercana a:

**SaaS B2B + logística + tecnología industrial.**

---

# 43. Dirección gráfica

## Conceptos visuales

* control;
* precisión;
* seguridad;
* movimiento;
* datos;
* conectividad;
* tecnología;
* confianza.

## Diseño

Mucho espacio negativo.

Tipografía grande.

Cards limpias.

Fondos claros combinados con secciones oscuras.

Animaciones muy discretas.

Dashboards reales o mockups profesionales.

Fotografía industrial de buena calidad.

---

# 44. Sistema de color

Crear variables, nunca colores dispersos directamente en los componentes.

```css
--brand-primary
--brand-secondary
--brand-accent

--background
--surface
--surface-dark

--text-primary
--text-secondary
--text-muted

--success
--warning
--danger

--border
```

Los valores definitivos deberán obtenerse del manual de marca/logo DUMAX.

---

# 45. Tipografía

Máximo dos familias.

## Headings

Tipografía tecnológica/geometría limpia.

## Body

Sans serif extremadamente legible.

Escala sugerida:

```text
Display XL
64–72 px

H1
52–64 px

H2
40–48 px

H3
28–32 px

Body large
18–20 px

Body
16–18 px

Small
14 px
```

Responsiva para móvil.

---

# 46. Componentes fundamentales

```text
Navbar
MegaMenu
MobileMenu

Hero
SectionHeader
Stats
LogoCloud

SolutionCard
IndustryCard
FeatureCard
ProductCard

DashboardMockup
DeviceCard

Testimonial
CaseStudyCard

CTASection
ContactForm
DemoForm

FAQ
Breadcrumb

Footer
```

---

# 47. Microanimaciones

Permitidas:

* fade;
* slide suave;
* contadores;
* hover;
* aparición de cards;
* movimiento muy ligero de mapas;
* trazado de rutas.

Evitar:

* scroll hijacking;
* textos volando;
* animaciones exageradas;
* parallax agresivo;
* vídeos pesados de fondo.

La percepción debe ser:

**premium, tecnológica y empresarial.**

---

# 48. Stack tecnológico

## Framework

**Next.js**

Utilizar App Router. La documentación oficial de Next.js mantiene App Router como su arquitectura moderna basada en filesystem y compatible con Server Components y las funciones recientes de React.

## Lenguaje

**TypeScript**

## UI

**React**

## CSS

**Tailwind CSS**

## Componentes

**shadcn/ui**

Utilizarlo como base técnica, no como apariencia predeterminada.

Los componentes deberán adaptarse completamente al diseño DUMAX.

## Iconografía

**Lucide Icons**

## Animaciones

**Motion / Framer Motion**, únicamente donde aporte valor.

---

# 49. Gestión de contenido

## Fase 1

Contenido almacenado dentro del repositorio.

Por ejemplo:

```text
/content
```

No implementar CMS inicialmente.

Ventajas:

* menor complejidad;
* menos superficie de ataque;
* no depende de WordPress;
* historial completo en Git.

## Fase futura

Si marketing necesita publicar constantemente:

evaluar CMS headless.

---

# 50. Formularios

Arquitectura:

```text
Browser
↓
Next.js
↓
API route / server action
↓
CRM / Email / Webhook
```

No exponer credenciales en frontend.

Preparar integración futura con Zoho CRM.

---

# 51. Analítica

Instalar desde lanzamiento:

* Google Analytics;
* Google Tag Manager;
* Google Search Console.

Eventos:

```text
demo_click
demo_submit

whatsapp_click
phone_click

contact_submit

solution_view
industry_view

platform_login_click

case_study_view
```

---

# 52. SEO técnico

Cada página debe tener:

```text
title
description
canonical
OpenGraph
Twitter metadata
structured data
```

También:

```text
sitemap.xml
robots.txt
```

URLs limpias.

Incorrecto:

```text
/products?id=392
```

Correcto:

```text
/soluciones/seguridad/control-combustible
```

---

# 53. SEO comercial

Construir páginas alrededor de intenciones reales.

Ejemplos:

```text
rastreo GPS para flotillas

GPS para tractocamiones

GPS para cajas secas

monitoreo de combustible

sensor de combustible para camiones

GPS para transporte de carga

videotelemetría para flotillas

monitoreo de temperatura para transporte

control de flotillas

software para gestión de flotillas
```

No llenar páginas con keywords artificialmente.

---

# 54. Rendimiento

Objetivos:

* imágenes WebP/AVIF;
* carga diferida;
* mínimo JavaScript innecesario;
* fuentes optimizadas;
* componentes server-side cuando tenga sentido;
* evitar librerías gigantes;
* evitar vídeo autoplay pesado.

---

# 55. Accesibilidad

Como mínimo:

* contraste;
* navegación con teclado;
* labels;
* estados focus;
* alt text;
* HTML semántico;
* formularios accesibles;
* reducción de movimiento si el sistema lo solicita.

---

# 56. Seguridad

El sitio no deberá contener:

* passwords;
* tokens;
* API keys;
* claves CRM;
* tokens de plataformas GPS;
* secretos de Google;
* credenciales.

Utilizar:

```text
.env.local
```

y variables del hosting.

`.env*` deberá estar protegido por `.gitignore`.

---

# 57. Arquitectura del repositorio

Nombre:

```text
dumax-web
```

Estructura:

```text
dumax-web/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   │
│   ├── soluciones/
│   ├── industrias/
│   ├── accesorios/
│   ├── casos-de-exito/
│   ├── nosotros/
│   ├── recursos/
│   ├── contacto/
│   ├── solicitar-demo/
│   └── acceso-plataformas/
│
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   ├── mega-menu.tsx
│   │   └── footer.tsx
│   │
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── stats.tsx
│   │   ├── solutions.tsx
│   │   ├── industries.tsx
│   │   └── cta.tsx
│   │
│   ├── ui/
│   └── forms/
│
├── content/
│   ├── solutions/
│   ├── industries/
│   ├── cases/
│   └── blog/
│
├── lib/
│   ├── analytics/
│   ├── seo/
│   ├── forms/
│   └── utils/
│
├── public/
│   ├── brand/
│   ├── images/
│   ├── devices/
│   ├── clients/
│   └── icons/
│
├── docs/
│   ├── BLUEPRINT.md
│   ├── BRAND.md
│   ├── DESIGN_SYSTEM.md
│   ├── CONTENT_GUIDE.md
│   ├── ARCHITECTURE.md
│   ├── SEO.md
│   └── ROADMAP.md
│
├── tests/
│
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

---

# 58. Documentación para Antigravity

Ésta será una parte crítica.

Antigravity puede operar con agentes sobre editor, terminal y navegador, por lo que mantener reglas y contexto dentro del propio repositorio reduce instrucciones repetitivas y facilita que el agente implemente y verifique cambios sobre la aplicación.

Crear:

```text
/docs/BLUEPRINT.md
```

Este documento.

Además:

```text
/docs/BRAND.md
```

Debe contener:

* colores;
* logos;
* tipografía;
* voz;
* fotografía;
* iconografía.

---

```text
/docs/DESIGN_SYSTEM.md
```

Debe especificar:

* botones;
* cards;
* backgrounds;
* spacing;
* grids;
* responsive;
* shadows;
* radius;
* animaciones.

---

```text
/docs/CONTENT_GUIDE.md
```

Debe especificar:

* cómo hablar de DUMAX;
* tono comercial;
* terminología;
* palabras que no utilizar;
* estructura de soluciones;
* CTAs.

---

```text
/docs/ARCHITECTURE.md
```

Debe documentar:

* stack;
* carpetas;
* componentes;
* convenciones;
* formularios;
* APIs.

---

# 59. Reglas obligatorias para agentes

Crear un archivo de instrucciones del proyecto que indique, como mínimo:

```text
1. No modificar el sistema de diseño sin autorización.

2. No introducir colores hardcoded.

3. No duplicar componentes existentes.

4. No instalar dependencias innecesarias.

5. No utilizar imágenes de baja calidad.

6. No utilizar Lorem Ipsum.

7. No inventar cifras de DUMAX.

8. No inventar clientes.

9. No inventar certificaciones.

10. No inventar ahorros o porcentajes.

11. Cada página debe ser responsive.

12. Cada cambio visual debe verificarse en desktop y móvil.

13. Ejecutar lint y build antes de considerar una tarea terminada.

14. Mantener TypeScript estricto.

15. No exponer secrets.

16. Mantener SEO metadata.

17. Priorizar rendimiento y accesibilidad.
```

---

# 60. Estrategia Git

Rama protegida:

```text
main
```

Desarrollo:

```text
develop
```

Features:

```text
feature/homepage
feature/navigation
feature/security-page
feature/industries
feature/contact-form
```

Fixes:

```text
fix/mobile-navigation
fix/form-validation
```

Nunca desarrollar directamente sobre `main`.

---

# 61. Entornos

## Local

Antigravity.

## Preview

Cada Pull Request genera preview.

## Production

```text
dumax.com.mx
```

---

# 62. Estrategia de implementación

No construir las 30 páginas simultáneamente.

## Fase 0 — Foundation

* GitHub;
* Next.js;
* TypeScript;
* Tailwind;
* lint;
* estructura;
* deploy;
* documentación.

---

## Fase 1 — Design System

Construir:

* colores;
* typography;
* buttons;
* cards;
* layout;
* navbar;
* footer.

No avanzar hasta aprobar visualmente.

---

## Fase 2 — Homepage

Construir exclusivamente `/`.

Debe alcanzar calidad de producción antes de expandir.

---

## Fase 3 — Soluciones

Primero:

```text
/soluciones
/soluciones/seguridad
/soluciones/eficiencia
/soluciones/tecnologia
```

Después las soluciones individuales.

---

## Fase 4 — Industrias

Crear landings sectoriales.

---

## Fase 5 — Conversión

* formulario;
* WhatsApp;
* demo;
* analítica;
* CRM.

---

## Fase 6 — Confianza

* nosotros;
* clientes;
* casos de éxito;
* cobertura.

---

## Fase 7 — SEO

* blog;
* contenidos;
* FAQs;
* landings.

---

# 63. MVP

La primera versión pública NO necesita todo el blueprint.

MVP:

```text
HOME
SOLUCIONES
SEGURIDAD
EFICIENCIA
TECNOLOGÍA
NOSOTROS
CONTACTO
SOLICITAR DEMO
AVISO DE PRIVACIDAD
```

Esto permite reemplazar rápidamente la página caída.

Posteriormente crecer.

---

# 64. Prioridades del MVP

### P0 — indispensable

Homepage
Navbar
Footer
Soluciones
Nosotros
Contacto
Demo
Responsive
SEO técnico
Analytics
Aviso privacidad

### P1

Industrias
Accesorios
Casos de éxito
Integraciones

### P2

Blog
Guías
FAQs
Calculadoras
Landing pages SEO

---

# 65. Métricas de éxito

No medir éxito por:

> “la página se ve bonita”.

Medir:

### Conversión

* demos solicitadas;
* WhatsApp iniciados;
* formularios;
* llamadas.

### Marketing

* sesiones orgánicas;
* keywords;
* landing pages;
* conversion rate.

### Comercial

* leads;
* leads calificados;
* oportunidades generadas.

### Técnico

* Core Web Vitals;
* uptime;
* errores;
* rendimiento.

---

# 66. Evolución futura

Una vez que el sitio corporativo esté consolidado pueden añadirse herramientas de mayor valor.

### Calculadora de ahorro

Combustible.

### Calculadora de TCO

Flotilla.

### Diagnóstico de operación

Cuestionario → solución recomendada.

### Simulador

“¿Qué solución necesita mi flotilla?”

### Portal de casos de éxito

### Centro de conocimiento

### Chat comercial

### Integración Zoho CRM

### Lead scoring

### Personalización por industria

---

# 67. Principio rector

Cada decisión del sitio deberá responder una pregunta:

**¿Esto ayuda a un prospecto a entender por qué debería confiar su operación a DUMAX?**

Si la respuesta es no, probablemente no debe estar en la página.

---

# 68. Resultado esperado

La nueva DUMAX Web deberá dejar de comunicar:

> “Vendemos GPS.”

y empezar a comunicar:

> **“DUMAX es el socio tecnológico que conecta, protege y optimiza mi operación.”**

Ese debe ser el eje del producto digital completo.

---

# 69. Definición de terminado — Blueprint v1

Este Blueprint queda listo para iniciar desarrollo cuando estén disponibles:

* logotipo vectorial;
* paleta oficial;
* tipografías oficiales;
* fotografías autorizadas;
* logos de clientes autorizados;
* teléfonos/correos definitivos;
* URLs de plataformas;
* textos legales;
* dominio/DNS;
* accesos GitHub;
* accesos Vercel;
* integraciones comerciales requeridas.

El siguiente entregable técnico será:

**DUMAX Web — Prompt Maestro Antigravity v1**

Su función será transformar este blueprint en la estructura inicial real del repositorio `dumax-web`, configurar el proyecto y construir la foundation sin comenzar todavía a improvisar el diseño.
