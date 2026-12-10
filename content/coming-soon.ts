export interface ComingSoonEntry {
  eyebrow: string;
  title: string;
  description: string;
  canonicalPath: string;
  backHref?: string;
  backLabel?: string;
}

export const topLevelComingSoon: Record<string, ComingSoonEntry> = {
  accesorios: {
    eyebrow: "HARDWARE Y SENSORES · PRÓXIMAMENTE",
    title: "Ecosistema de dispositivos y accesorios",
    description:
      "Estamos preparando el catálogo informativo de dispositivos telemáticos, sensores y accesorios compatibles con las soluciones DUMAX.",
    canonicalPath: "/accesorios",
    backHref: "/soluciones",
    backLabel: "Explorar soluciones activas",
  },
  "aviso-privacidad": {
    eyebrow: "INFORMACIÓN LEGAL · PRÓXIMAMENTE",
    title: "Aviso de privacidad",
    description:
      "Estamos actualizando la publicación digital de nuestro aviso de privacidad en el nuevo portal corporativo de DUMAX.",
    canonicalPath: "/aviso-privacidad",
  },
  "casos-de-exito": {
    eyebrow: "EXPERIENCIA OPERATIVA · PRÓXIMAMENTE",
    title: "Casos de éxito",
    description:
      "Próximamente publicaremos casos documentados de implementación tecnológica, seguridad y eficiencia operativa en flotas empresariales.",
    canonicalPath: "/casos-de-exito",
    backHref: "/soluciones",
    backLabel: "Conocer soluciones disponibles",
  },
  contacto: {
    eyebrow: "ATENCIÓN COMERCIAL · PRÓXIMAMENTE",
    title: "Contacto comercial y atención especializada",
    description:
      "Estamos habilitando el formulario de contacto directo de nuestro nuevo sitio web. Si ya eres cliente, puedes ingresar directamente a tu plataforma desde el selector de acceso.",
    canonicalPath: "/contacto",
  },
  industrias: {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Tecnología adaptada a cada industria",
    description:
      "Estamos preparando las secciones especializadas por sector operativo: transporte y logística, cadena de frío, distribución, construcción, agricultura y transporte de personal.",
    canonicalPath: "/industrias",
    backHref: "/soluciones",
    backLabel: "Ver soluciones disponibles",
  },
  nosotros: {
    eyebrow: "EMPRESA · PRÓXIMAMENTE",
    title: "Nosotros",
    description:
      "Estamos preparando esta sección con información sobre nuestra trayectoria, equipo de ingeniería, soporte operativo y cobertura nacional.",
    canonicalPath: "/nosotros",
  },
  recursos: {
    eyebrow: "CENTRO DE RECURSOS · PRÓXIMAMENTE",
    title: "Recursos, guías y preguntas frecuentes",
    description:
      "Próximamente encontrarás artículos técnicos, guías operativas y respuestas a preguntas frecuentes sobre telemetría y gestión de flotas.",
    canonicalPath: "/recursos",
  },
  "solicitar-demo": {
    eyebrow: "DEMOSTRACIÓN COMERCIAL · PRÓXIMAMENTE",
    title: "Solicitar una demostración",
    description:
      "Estamos integrando el formulario de solicitud de demostración en nuestro nuevo portal. Mientras tanto, puedes explorar el portafolio de soluciones activas o acceder a tu plataforma si ya eres cliente.",
    canonicalPath: "/solicitar-demo",
    backHref: "/soluciones",
    backLabel: "Explorar soluciones DUMAX",
  },
  cumplimiento: {
    eyebrow: "SOLUCIONES · PRÓXIMAMENTE",
    title: "Soluciones de cumplimiento y trazabilidad",
    description:
      "Estamos preparando el detalle de nuestras herramientas para respaldar evidencia operativa, inspecciones, registros y procesos auditables.",
    canonicalPath: "/soluciones/cumplimiento",
    backHref: "/soluciones",
    backLabel: "Volver a soluciones",
  },
  tecnologia: {
    eyebrow: "INGENIERÍA Y CONECTIVIDAD · PRÓXIMAMENTE",
    title: "Tecnología, integraciones y desarrollo a la medida",
    description:
      "Próximamente publicaremos el detalle técnico sobre integraciones con ERP, CRM y TMS, consumo mediante APIs y Web Services, reportes personalizados y desarrollos especializados.",
    canonicalPath: "/soluciones/tecnologia",
    backHref: "/soluciones",
    backLabel: "Volver a soluciones",
  },
  terminos: {
    eyebrow: "INFORMACIÓN LEGAL · PRÓXIMAMENTE",
    title: "Términos y condiciones",
    description:
      "Estamos actualizando la publicación de los términos y condiciones de uso del portal corporativo de DUMAX.",
    canonicalPath: "/terminos",
  },
};

export const industrySlugsComingSoon: Record<string, ComingSoonEntry> = {
  "transporte-logistica": {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Transporte y logística",
    description:
      "Estamos preparando esta sección enfocada en visibilidad en ruta, seguridad patrimonial, control de combustible y eficiencia para operaciones de autotransporte.",
    canonicalPath: "/industrias/transporte-logistica",
    backHref: "/soluciones/seguridad",
    backLabel: "Ver soluciones de seguridad",
  },
  "cadena-frio": {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Cadena de frío",
    description:
      "Estamos preparando esta sección enfocada en trazabilidad, monitoreo con sensores compatibles y seguimiento operativo para carga refrigerada.",
    canonicalPath: "/industrias/cadena-frio",
    backHref: "/soluciones/seguridad/seguridad-carga",
    backLabel: "Ver seguridad para carga",
  },
  distribucion: {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Distribución y reparto",
    description:
      "Estamos preparando esta sección orientada al control de recorridos, geocercas, tiempos operativos y visibilidad en operaciones de distribución.",
    canonicalPath: "/industrias/distribucion",
    backHref: "/soluciones/eficiencia",
    backLabel: "Ver soluciones de eficiencia",
  },
  construccion: {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Construcción y maquinaria",
    description:
      "Estamos preparando esta sección orientada al seguimiento de ubicación, horas de trabajo, mantenimiento y control de activos en obra.",
    canonicalPath: "/industrias/construccion",
    backHref: "/soluciones/eficiencia/mantenimiento",
    backLabel: "Ver gestión de mantenimiento",
  },
  agricultura: {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Operaciones agrícolas",
    description:
      "Estamos preparando esta sección sobre seguimiento de maquinaria, zonas de trabajo, combustible y labores en campo.",
    canonicalPath: "/industrias/agricultura",
    backHref: "/soluciones/eficiencia",
    backLabel: "Ver soluciones de eficiencia",
  },
  "transporte-personal": {
    eyebrow: "INDUSTRIAS · PRÓXIMAMENTE",
    title: "Transporte de personal",
    description:
      "Estamos preparando esta sección dedicada al control de rutas corporativas, paradas definidas, cumplimiento de horarios y seguridad de operadores.",
    canonicalPath: "/industrias/transporte-personal",
    backHref: "/soluciones/seguridad/seguridad-operadores",
    backLabel: "Ver seguridad para operadores",
  },
};

export const efficiencySlugsComingSoon: Record<string, ComingSoonEntry> = {
  "logistica-entregas": {
    eyebrow: "SOLUCIONES DE EFICIENCIA · PRÓXIMAMENTE",
    title: "Logística y entregas",
    description:
      "Estamos preparando la página detallada sobre planificación de pedidos, organización de rutas y seguimiento de estados de entrega.",
    canonicalPath: "/soluciones/eficiencia/logistica-entregas",
    backHref: "/soluciones/eficiencia",
    backLabel: "Volver a soluciones de eficiencia",
  },
  "transporte-personal": {
    eyebrow: "SOLUCIONES DE EFICIENCIA · PRÓXIMAMENTE",
    title: "Transporte de personal",
    description:
      "Estamos preparando la página detallada sobre administración de rutas, paradas programadas y seguimiento de horarios operativos.",
    canonicalPath: "/soluciones/eficiencia/transporte-personal",
    backHref: "/soluciones/eficiencia",
    backLabel: "Volver a soluciones de eficiencia",
  },
  "costos-operacion": {
    eyebrow: "SOLUCIONES DE EFICIENCIA · PRÓXIMAMENTE",
    title: "Costos de operación",
    description:
      "Estamos preparando la página detallada sobre registro y análisis de gastos operativos vinculados a unidades y recorridos.",
    canonicalPath: "/soluciones/eficiencia/costos-operacion",
    backHref: "/soluciones/eficiencia",
    backLabel: "Volver a soluciones de eficiencia",
  },
  "eficiencia-flota": {
    eyebrow: "SOLUCIONES DE EFICIENCIA · PRÓXIMAMENTE",
    title: "Eficiencia de flota",
    description:
      "Estamos preparando la página detallada sobre análisis de utilización de unidades, tiempos de actividad, ralentí e inactividad.",
    canonicalPath: "/soluciones/eficiencia/eficiencia-flota",
    backHref: "/soluciones/eficiencia",
    backLabel: "Volver a soluciones de eficiencia",
  },
  "formularios-inspecciones": {
    eyebrow: "SOLUCIONES DE EFICIENCIA · PRÓXIMAMENTE",
    title: "Formularios e inspecciones",
    description:
      "Estamos preparando la página detallada sobre digitalización de checklists, inspecciones operativas y captura de evidencia en campo.",
    canonicalPath: "/soluciones/eficiencia/formularios-inspecciones",
    backHref: "/soluciones/eficiencia",
    backLabel: "Volver a soluciones de eficiencia",
  },
  "gestion-agricola": {
    eyebrow: "SOLUCIONES DE EFICIENCIA · PRÓXIMAMENTE",
    title: "Gestión agrícola",
    description:
      "Estamos preparando la página detallada sobre seguimiento de labores en campo, geocercas agrícolas, maquinaria e historial operativo.",
    canonicalPath: "/soluciones/eficiencia/gestion-agricola",
    backHref: "/soluciones/eficiencia",
    backLabel: "Volver a soluciones de eficiencia",
  },
};

export const technologySlugsComingSoon: Record<string, ComingSoonEntry> = {
  integraciones: {
    eyebrow: "TECNOLOGÍA · PRÓXIMAMENTE",
    title: "Integraciones empresariales",
    description:
      "Estamos preparando el detalle sobre conectividad de datos telemáticos con sistemas ERP, TMS, CRM y herramientas internas.",
    canonicalPath: "/soluciones/tecnologia/integraciones",
    backHref: "/soluciones",
    backLabel: "Volver a soluciones",
  },
  "api-webservices": {
    eyebrow: "TECNOLOGÍA · PRÓXIMAMENTE",
    title: "APIs y Web Services",
    description:
      "Estamos preparando la documentación comercial sobre consumo programático e intercambio automatizado de información operativa.",
    canonicalPath: "/soluciones/tecnologia/api-webservices",
    backHref: "/soluciones",
    backLabel: "Volver a soluciones",
  },
  "desarrollo-medida": {
    eyebrow: "TECNOLOGÍA · PRÓXIMAMENTE",
    title: "Desarrollo a la medida",
    description:
      "Estamos preparando esta sección sobre diseño y desarrollo de flujos, tableros y automatizaciones adaptadas a requerimientos específicos de cada operación.",
    canonicalPath: "/soluciones/tecnologia/desarrollo-medida",
    backHref: "/soluciones",
    backLabel: "Volver a soluciones",
  },
  "reportes-personalizados": {
    eyebrow: "TECNOLOGÍA · PRÓXIMAMENTE",
    title: "Reportes personalizados",
    description:
      "Estamos preparando el detalle sobre estructuración de indicadores, tableros y reportes adaptados a las reglas de negocio de tu flota.",
    canonicalPath: "/soluciones/tecnologia/reportes-personalizados",
    backHref: "/soluciones",
    backLabel: "Volver a soluciones",
  },
};

export const resourceSlugsComingSoon: Record<string, ComingSoonEntry> = {
  "preguntas-frecuentes": {
    eyebrow: "RECURSOS · PRÓXIMAMENTE",
    title: "Preguntas frecuentes",
    description:
      "Estamos preparando las respuestas a las consultas más frecuentes sobre nuestras plataformas, dispositivos, telemetría y acompañamiento.",
    canonicalPath: "/recursos/preguntas-frecuentes",
    backHref: "/soluciones",
    backLabel: "Explorar soluciones",
  },
  blog: {
    eyebrow: "RECURSOS · PRÓXIMAMENTE",
    title: "Blog DUMAX",
    description:
      "Próximamente publicaremos artículos sobre seguridad patrimonial, telemetría vehicular, control de combustible y eficiencia de flotas.",
    canonicalPath: "/recursos/blog",
    backHref: "/soluciones",
    backLabel: "Explorar soluciones",
  },
  guias: {
    eyebrow: "RECURSOS · PRÓXIMAMENTE",
    title: "Guías técnicas y operativas",
    description:
      "Próximamente compartiremos guías prácticas para apoyar la gestión, seguridad y análisis de datos en flotas empresariales.",
    canonicalPath: "/recursos/guias",
    backHref: "/soluciones",
    backLabel: "Explorar soluciones",
  },
};
