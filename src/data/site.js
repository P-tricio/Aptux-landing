export const nav = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Contacto', href: '#contacto' },
]

export const services = [
  {
    slug: 'whatsapp',
    icon: 'MessageCircle',
    name: 'WhatsApp API',
    desc: 'Integración con WhatsApp Business API. Mensajes automatizados, respuestas inteligentes y atención al cliente 24/7 sin intervención humana.',
    color: '#25D366',
  },
  {
    slug: 'automatizacion',
    icon: 'Workflow',
    name: 'Automatización n8n',
    desc: 'Flujos de trabajo personalizados que conectan todas tus herramientas. Elimina tareas repetitivas y automatiza procesos complejos.',
    color: '#00d4ff',
  },
  {
    slug: 'airtable',
    icon: 'Database',
    name: 'Airtable',
    desc: 'Bases de datos relacionales inteligentes. Organización de datos, informes automáticos y paneles de control en tiempo real.',
    color: '#0066ff',
  },
  {
    slug: 'ia',
    icon: 'Brain',
    name: 'Integración IA',
    desc: 'Procesamiento de lenguaje natural, clasificación inteligente y modelos de IA adaptados a tu negocio y flujo operativo.',
    color: '#8b5cf6',
  },
  {
    slug: 'analytics',
    icon: 'BarChart3',
    name: 'Analytics',
    desc: 'Dashboards en tiempo real, monitoreo de rendimiento e informes personalizados para decisiones basadas en datos.',
    color: '#f59e0b',
  },
  {
    slug: 'soporte',
    icon: 'Shield',
    name: 'Soporte 24/7',
    desc: 'Soporte técnico continuo, monitoreo de sistemas y respuesta inmediata ante cualquier incidencia.',
    color: '#10b981',
  },
]

export const steps = [
  {
    number: '01',
    icon: 'MessageSquare',
    title: 'Diagnóstico',
    desc: 'Analizamos tu operativa actual e identificamos los procesos con mayor potencial de automatización.',
  },
  {
    number: '02',
    icon: 'Settings',
    title: 'Diseño',
    desc: 'Diseñamos el flujo automatizado a medida, integrando todas tus herramientas existentes.',
  },
  {
    number: '03',
    icon: 'Zap',
    title: 'Implementación',
    desc: 'Desplegamos y configuramos el sistema en tiempo récord, sin interrumpir tu operativa.',
  },
  {
    number: '04',
    icon: 'TrendingUp',
    title: 'Escalado',
    desc: 'Monitorizamos, optimizamos y escalamos el sistema conforme crece tu negocio.',
  },
]

export const stats = [
  { value: 24, suffix: '/7', label: 'Operación Continua' },
  { value: 0, suffix: '%', label: 'Errores Humanos' },
  { value: 3, suffix: 'x', label: 'Más Eficiencia' },
  { value: 1, prefix: '<', suffix: 's', label: 'Tiempo Respuesta' },
]

export const problems = [
  {
    icon: 'Clock',
    title: 'Tiempo perdido en tareas repetitivas',
    desc: 'Tu equipo dedica horas a copiar datos, enviar emails manuales y gestionar hojas de cálculo que podrían automatizarse.',
  },
  {
    icon: 'AlertTriangle',
    title: 'Errores humanos costosos',
    desc: 'Los procesos manuales generan inconsistencias, duplicados y errores que afectan a tus clientes y a tu reputación.',
  },
  {
    icon: 'TrendingDown',
    title: 'Crecimiento limitado por la operativa',
    desc: 'Cada nuevo cliente multiplica la carga operativa. Sin automatización, escalar significa contratar más personal.',
  },
]

export const contact = {
  whatsapp: '+34667895697',
  email: 'hola@aptux.es',
  portal: 'https://chat.aptux.es',
}
