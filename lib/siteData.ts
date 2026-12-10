export const SITE_CONFIG = {
  name: "MBL Soluciones Integrales",
  shortName: "MBL Soluciones",
  domain: "mblsol.cl",
  url: "https://mblsol.cl",
  email: "mbasoa@mblsol.org",
  phoneDisplay: "+56 9 9480 8162",
  phoneRaw: "56994808162",
  location: "Región Metropolitana, Chile",
  defaultWhatsAppMessage: "Hola, quiero más información sobre una evaluación inicial gratuita.",
} as const;

export function buildWhatsAppUrl(message: string = SITE_CONFIG.defaultWhatsAppMessage): string {
  return `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: "compass" | "factory" | "calculator" | "leaf";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "roadmap-ambiental",
    code: "01 / ESTRATEGIA",
    title: "Road Map Ambiental",
    summary: "Generación y acompañamiento de un plan maestro en medio ambiente adaptado a tu operación.",
    deliverables: [
      "Diagnóstico inicial de brechas y prioridades",
      "Plan maestro con metas, plazos y responsables",
      "Acompañamiento continuo en la ejecución",
    ],
    icon: "compass",
  },
  {
    id: "procesos-industriales",
    code: "02 / OPERACIONES",
    title: "Procesos Industriales",
    summary: "Eleve su eficiencia operativa con nuestra optimización de procesos industriales y reduzca costos.",
    deliverables: [
      "Mapeo de cuellos de botella y tiempos de ciclo",
      "Optimización de recursos humanos y equipos",
      "Reducción de consumos energéticos y merma",
    ],
    icon: "factory",
  },
  {
    id: "evaluacion-proyectos",
    code: "03 / INGENIERÍA Y FINANZAS",
    title: "Evaluación de Proyectos y Fórmulas",
    summary: "Optimice sus operaciones con análisis expertos de costos, tiempos, factibilidad e instalación.",
    deliverables: [
      "Evaluación técnico-económica de proyectos",
      "Análisis de fórmulas, insumos y proveedores",
      "Estimación de plazos, inversión y retorno",
    ],
    icon: "calculator",
  },
  {
    id: "mejora-ambiental-iso",
    code: "04 / NORMATIVA",
    title: "Proyectos de Mejora Medioambiental y Requerimientos Legales",
    summary: "Implementación de un sistema de gestión ambiental basado en la norma internacional ISO 14001.",
    deliverables: [
      "Implementación de gestión ambiental ISO 14001",
      "Cumplimiento normativo y requisitos legales",
      "Planes de mitigación, reciclaje y sostenibilidad",
    ],
    icon: "leaf",
  },
];

export interface HighlightPillar {
  category: string;
  subtitle: string;
  bullets: string[];
}

export const HIGHLIGHTS: HighlightPillar[] = [
  {
    category: "Eficiencia",
    subtitle: "Soluciones Integrales",
    bullets: [
      "Optimización energética mediante la evaluación de los principales consumidores y la consecuente reducción de gastos.",
      "Disminución del tiempo de producción mediante la optimización de recursos humanos y equipos.",
    ],
  },
  {
    category: "Optimización",
    subtitle: "Estratégica",
    bullets: [
      "Evaluación de proyectos de automatización para reducir costos.",
      "Búsqueda de nuevos proveedores y negociaciones estratégicas para obtener condiciones y precios más favorables.",
    ],
  },
  {
    category: "Innovación",
    subtitle: "Empresarial",
    bullets: [
      "Cambio de pack para lograr una reducción de costos y un mejor enfoque en sostenibilidad.",
      "Evaluación de proyectos orientados a la reducción de desperdicios (merma, Waste).",
    ],
  },
  {
    category: "Mejora continua",
    subtitle: "Empresarial",
    bullets: [
      "Automatización y evaluación de tareas administrativas aplicando la metodología Six Sigma.",
      "Alianza estratégica con empresas y fundaciones ambientales para fortalecer el claim.",
    ],
  },
];

export const ABOUT_PARAGRAPHS = [
  "Maximizando eficiencia y reduciendo costos con enfoque en procesos seguros y ambientalmente responsables.",
  "Si enfrenta dificultades, podemos ofrecer soluciones y respuestas, desde acuerdos con proveedores hasta la ejecución de tareas específicas que puedan generar carga en usted o en su equipo.",
  "Si es necesario evaluar algún proyecto, así como los costos, tiempos e instalación asociados, podemos realizarlo.",
  "Elaboramos planes medioambientales conforme a la norma ISO 14001 y desarrollamos estrategias de optimización de procesos y costos basadas en la metodología Six Sigma.",
];
