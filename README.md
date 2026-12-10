# DUMAX Web — Sitio Corporativo (Next.js)

Aplicación web corporativa de **DUMAX Smart Tracking** construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS v4**.

Esta versión está preparada para despliegue inmediato en producción sin dependencia de WordPress ni bases de datos externas.

---

## 1. Requisitos del servidor (Equipo de TI)

- **Node.js:** `>= 20.9.0` (recomendado **Node.js 20 LTS** o **Node.js 22 LTS**)
- **Gestor de paquetes:** `npm` (incluido con Node.js)
- **Base de datos / servicios externos:** No requiere base de datos ni credenciales externas para operar en esta fase.

---

## 2. Despliegue en servidor propio (Linux / Windows / VM + Nginx / PM2)

```bash
# 1. Clonar el repositorio
git clone https://github.com/kuniodiki/dumax-web.git
cd dumax-web

# 2. Instalar dependencias exactas desde package-lock.json
npm ci

# 3. Compilar versión optimizada de producción
npm run build
# Nota: si el servidor de compilación opera detrás de un proxy corporativo con inspección SSL, usar:
# npx next build --webpack

# 4. Iniciar servidor de producción (puerto 3000 por defecto)
npm run start
```

### Cambiar puerto de ejecución (opcional)

- **Linux:** `PORT=8080 npm run start`
- **Windows PowerShell:** `$env:PORT=8080; npm run start`

### Ejecución persistente con PM2 (recomendado en VPS/VM)

```bash
pm2 start npm --name "dumax-web" -- start
pm2 save
```

Detrás de **Nginx / Apache / Cloudflare**, apuntar el `proxy_pass` a `http://127.0.0.1:3000`.

---

## 3. Despliegue en Vercel (Alternativa Cloud)

1. Importar el repositorio `kuniodiki/dumax-web` en Vercel.
2. **Framework Preset:** `Next.js` (detección automática).
3. **Build Command:** `npm run build`
4. **Install Command:** `npm ci`
5. Conectar el dominio principal de DUMAX en la sección *Domains*.

---

## 4. Variables de entorno (Opcionales)

En esta versión no existen secretos obligatorios para compilar ni ejecutar el sitio. Si se desea definir la URL base pública, copiar `.env.example` a `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://www.dumaxst.com
```

---

## 5. Estado actual de rutas publicadas

### Páginas activas y completas
- `/` — Inicio corporativo DUMAX
- `/acceso-plataformas` — Selector de acceso a plataformas para clientes:
  - **DUMAX Premium:** https://gps.dumaxst.com/
  - **DUMAX Pro:** https://gps2.dumaxst.com/new/?login=1
  - **DUMAX Lite:** https://app.dumaxst.com/
- `/solicitar-demo` — Cuestionario comercial de solicitud de demostración + envío directo por WhatsApp (`81 1454 5538`) / correo (`Help@dumaxst.com`) y API `/api/demo` (opcionalmente conectable vía `DEMO_WEBHOOK_URL`)
- `/contacto` — Canales oficiales de atención DUMAX (Llamadas `811 454 55 38`, WhatsApp `81 1454 5538`, correo `Help@dumaxst.com`)
- `/soluciones` — Hub general de soluciones
- `/soluciones/seguridad` — Hub de soluciones de seguridad
  - `/soluciones/seguridad/monitoreo-gps`
  - `/soluciones/seguridad/seguridad-carga`
  - `/soluciones/seguridad/seguridad-operadores`
  - `/soluciones/seguridad/control-combustible`
- `/soluciones/eficiencia` — Hub de soluciones de eficiencia
  - `/soluciones/eficiencia/ecodriving`
  - `/soluciones/eficiencia/mantenimiento`

### Secciones en estado "Próximamente"
Todas las rutas secundarias aún en desarrollo (`/industrias/*`, `/soluciones/tecnologia/*`, `/soluciones/cumplimiento`, módulos restantes de eficiencia, `/nosotros`, `/casos-de-exito`, `/recursos/*`, `/accesorios`, `/aviso-privacidad`, `/terminos`) responden con una vista corporativa de **Próximamente** (`noindex`) y enlaces hacia las soluciones activas y al acceso a plataformas.

Asimismo, cualquier URL antigua heredada del sitio anterior en WordPress muestra una página corporativa con acceso directo a **Entrar a plataforma** y **Explorar soluciones**.

---

## 6. Verificación de calidad antes de desplegar

```bash
npm run lint
npm run build
```
