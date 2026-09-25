# Walkthrough: Ecodriving

Documentación visual y técnica de la implementación de la solución **Ecodriving** en DUMAX Web (`/soluciones/eficiencia/ecodriving`).

---

## 1. Resultado

Se implementó la primera página individual de la categoría **Eficiencia**: `/soluciones/eficiencia/ecodriving`. Esta página sirve como patrón visual y arquitectónico para las demás soluciones de eficiencia del proyecto.

La página fue construida mediante 11 secciones modulares Server Component bajo `components/solutions/detail/ecodriving/`, con un ritmo visual alternante entre secciones oscuras (`bg-bg-dark`), claras (`bg-surface-light`) y off-white (`bg-surface-secondary`), respetando estrictamente el Design System, las directrices de `PRODUCT_MATRIX.md` y la confidencialidad de proveedores.

---

## 2. Desktop (Viewport: 1440px)

### 01. Hero (Dark)
Breadcrumb (`Soluciones / Eficiencia / Ecodriving`), H1 centrado en entendimiento de conducción y oportunidades de mejora, CTAs duales, nota discreta de disponibilidad y pipeline conceptual (Conductor/Vehículo → Eventos → Telemetría → Análisis).

![Desktop 01 Hero](/docs/screenshots/ecodriving/desktop-01-hero.png)

---

### 02. El Reto + Capacidades (Light & Off-white)
El reto operativo con 4 problemáticas (Eventos aislados, Comparación limitada, Historial disperso, Decisiones sin datos) seguido por las 6 capacidades funcionales estructuradas.

![Desktop 02 Reto y Capacidades](/docs/screenshots/ecodriving/desktop-02-reto-capacidades.png)

---

### 03. Cómo Funciona (Dark)
Flujo de 4 fases que describe el proceso de la cabina al análisis de oficina (01 VEHÍCULO → 02 TELEMETRÍA → 03 ANÁLISIS → 04 OPERACIÓN).

![Desktop 03 Cómo Funciona](/docs/screenshots/ecodriving/desktop-03-como-funciona.png)

---

### 04. Visibilidad Operativa / Placeholder Ecodriving (Light)
Marco visual reservado para captura de pantalla de Ecodriving con la etiqueta `[ASSET PENDING — SCREENSHOT ECODRIVING]`, requerimientos de anonimización y 3 puntos de contexto operativo.

![Desktop 04 Visibilidad Operativa Placeholder](/docs/screenshots/ecodriving/desktop-04-visibilidad-operativa.png)

---

### 05. Aplicaciones (Off-white)
4 sectores clave de aplicación (Transporte de carga, Distribución, Transporte de personal, Flotas de servicio) sin promesas desmedidas de reducción de siniestralidad.

![Desktop 05 Aplicaciones](/docs/screenshots/ecodriving/desktop-05-aplicaciones.png)

---

### 06. Tecnología en Campo (Light)
Dispositivos telemáticos documentados (`ECO5 Lite`, `PRO5 Lite`, `GV310LAU`) con enlace hacia `/accesorios`.

![Desktop 06 Tecnología en Campo](/docs/screenshots/ecodriving/desktop-06-tecnologia-campo.png)

---

### 07. Configuración Operativa (Off-white)
Metodología de 4 pasos para adaptar el seguimiento a la flota (01 DEFINIMOS, 02 CONFIGURAMOS, 03 CAPACITAMOS, 04 ACOMPAÑAMOS).

![Desktop 07 Configuración Operativa](/docs/screenshots/ecodriving/desktop-07-configuracion-operativa.png)

---

### 08. Soluciones Relacionadas (Light)
Módulos complementarios conectados: Gestión de mantenimiento (`/soluciones/eficiencia/mantenimiento`), Eficiencia de flota (`/soluciones/eficiencia/eficiencia-flota`) y Seguridad para operadores (`/soluciones/seguridad/seguridad-operadores`).

![Desktop 08 Soluciones Relacionadas](/docs/screenshots/ecodriving/desktop-08-soluciones-relacionadas.png)

---

### 09. Acompañamiento DUMAX (Light)
Fotografía real del equipo consultor e ingenieros DUMAX junto con los 4 pilares de servicio (Consultoría, Configuración, Capacitación, Soporte).

![Desktop 09 Acompañamiento DUMAX](/docs/screenshots/ecodriving/desktop-09-acompanamiento-dumax.png)

---

### 10. CTA Final (Dark)
Llamada a la acción orientada a resolver dudas operativas de seguimiento de flotas con botones hacia `/solicitar-demo`.

![Desktop 10 CTA Final](/docs/screenshots/ecodriving/desktop-10-cta-final.png)

---

## 3. Mobile (Viewport: 390px)

### 01. Hero Mobile
Encabezado, CTAs apilados verticalmente y pipeline conceptual adaptable sin desborde.

![Mobile 01 Hero](/docs/screenshots/ecodriving/mobile-01-hero.png)

---

### 02. Capacidades Mobile
Tarjetas en stack vertical con tipografía legible y márgenes consistentes.

![Mobile 02 Capacidades](/docs/screenshots/ecodriving/mobile-02-capacidades.png)

---

### 03. Placeholder Ecodriving Mobile
Marco 16:9 con contenedor estructurado de asset pendiente adaptable en pantalla móvil.

![Mobile 03 Placeholder Ecodriving](/docs/screenshots/ecodriving/mobile-03-placeholder-ecodriving.png)

---

### 04. Acompañamiento DUMAX Mobile
Fotografía real y tarjetas de servicio ajustadas a una sola columna.

![Mobile 04 Acompañamiento](/docs/screenshots/ecodriving/mobile-04-acompanamiento.png)

---

### 05. CTA Final Mobile
Cierre con acciones claras y accesibles en pantallas pequeñas.

![Mobile 05 CTA Final](/docs/screenshots/ecodriving/mobile-05-cta-final.png)

---

## 4. Claims y Producto

- **Ecodriving NO se atribuye a DUMAX Lite:** La página incluye la mención discreta en el hero y la tarjeta de compatibilidad de plan (`DUMAX Pro` / `DUMAX Premium`).
- **Disponibilidad:** Se utiliza textualmente la fórmula aprobada: *“Disponibilidad según plan, hardware y configuración del proyecto.”*
- **Proveedores externos:** No se menciona ninguna plataforma de terceros (Wialon, Gurtam, etc.). Todo el contenido se comunica bajo la marca y soluciones DUMAX.
- **Claims prohibidos omitidos:** 
  - Cero promesas de ahorro porcentual de combustible.
  - Cero garantías de reducción de siniestros o accidentes.
  - Cero afirmaciones de reducción de mantenimiento o primas de seguros.
  - Cero claims de IA, algoritmos predictivos o rankings punitivos hacia conductores.

---

## 5. Asset Pendiente

### `[ASSET PENDING — SCREENSHOT ECODRIVING]`

Se requiere una captura de pantalla real y anonimizada de **DUMAX Pro** o **DUMAX Premium** mostrando preferentemente:
- Eventos de conducción;
- Aceleraciones, frenados bruscos o giros;
- Detalle de viaje;
- Comparación de conductores;
- Scoring de conducción (únicamente si existe y está aprobado).

**Restricciones obligatorias para el asset:**
- NO usar capturas de DUMAX Lite como evidencia de Ecodriving.
- NO generar dashboard ficticio ni gráficos inventados.
- Anonimizar nombres de clientes, operadores, placas, correos y marcas de software de terceros.
- Formato recomendado: WebP / PNG, proporción 16:9 (1920×1080 o superior).

---

## 6. QA Técnico y Responsivo

- **Desktop (1440px / 1280px):** Jerarquía visual equilibrada, sin solapamientos, navegación fluida.
- **Tablet (768px):** Adaptación a grids de 2 columnas, espaciados consistentes y pipeline legible.
- **Mobile (390px / 375px):** Sin desbordamiento horizontal (`overflow-x: hidden`), botones a ancho completo, navegación colapsable.
- **Consola del Navegador:** 0 errores JavaScript (`console.error: 0`).
- **`npm run lint`:** Exited with code 0 (0 warnings, 0 errors).
- **`npm run build`:** Exited with code 0 (Next.js 16.3.1 Turbopack static export exitoso para `○ /soluciones/eficiencia/ecodriving`).
