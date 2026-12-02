export const profileData = {
  name: 'Pedro Cazon',
  role: 'Sistemas, Desarrollo de Software & Infraestructura Self-Hosted',
  location: 'Retiro, Buenos Aires',
  email: 'pecazon03@gmail.com',
  phone: '+54 11 2245-8868',
  availability: 'Abierto a oportunidades IT (Sistemas, Backend/Full-Stack, Automatización & Infra)',
  bio: 'Estudiante de Ingeniería en Sistemas de Información (UTN FRBA) y Técnico en Computación. Busco dedicarme al desarrollo de sistemas que resuelvan cuellos de botella reales: ya construí desde pipelines de auditoría documental con modelos de visión locales y plataformas de e-commerce/ERP sin comisiones, hasta el mantenimiento de nuestros propios servidores físicos en rack.',
  quickStats: [
    { value: '+3.510', label: 'Expedientes PDF auditados en prod' },
    { value: '2', label: 'Sistemas principales en producción' },
    { value: '0%', label: 'Dependencia de SaaS pagos / pasarelas' },
    { value: '100%', label: 'Self-hosted en servidores propios' },
  ],
  links: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    cvPath: '/CV-Pedro-Cazon.pdf',
  },
};

export const productionProjects = [
  {
    id: 'auditia',
    code: 'PROD-01',
    title: 'AuditIA — Auditoría Forense de Expedientes PDF',
    subtitle: 'Plataforma web y motor multimodal local para facturación médica de alta complejidad',
    status: 'En Producción',
    accent: 'emerald',
    problem:
      'En auditoría farmacéutica, cada factura es un PDF escaneado de 5 a 7 hojas (Factura AFIP, Remito, Trazabilidad ANMAT, Autorización de Obra Social y Receta médica) que deben tener correlación exacta en drogas, fechas, matrículas e importes. Revisar cientos de carpetas a mano implicaba horas operativas y riesgo de errores humanos.',
    solution:
      'Plataforma web con mesa pericial Split-Screen y un pipeline híbrido local que auto-rota cada página, clasifica los comprobantes, extrae datos tabulares por coordenadas espaciales y delega las recetas manuscritas a un modelo de visión local (Qwen2.5-VL 7B), cruzando todo contra un Vademécum clínico.',
    highlights: [
      'Cascada híbrida: orientación y clasificación ONNX (PP-LCNet + DINOv2) que resuelve el 63,8% de hojas sin gastar GPU pesada.',
      'Extractor espacial 2D (RapidOCR) con Gate Matemático (suma de ítems = total) + fallback automático a Qwen2.5-VL-7B local.',
      'Pool Multi-GPU concurrente (reparto dinámico work-stealing de facturas entre placas de video).',
      'Persistencia híbrida relacional + JSONB en PostgreSQL 16 aislada de Internet pública para resguardar datos médicos (PHI).',
    ],
    metrics: [
      { metric: '+3.510', detail: 'Facturas reales procesadas' },
      { metric: '100%', detail: 'Precisión Débito SÍ/NO (benchmark)' },
      { metric: 'USD 0', detail: 'Costo en APIs de IA externas' },
    ],
    pipelineSteps: [
      {
        step: '01',
        name: 'Renderizado & Auto-Rotación',
        tech: 'PyMuPDF (300 DPI) + PP-LCNet ONNX',
        detail: 'Convierte cada página sin pérdida y corrige escaneos rotados a 90°/180°/270° en milisegundos.',
      },
      {
        step: '02',
        name: 'Clasificación Open-Set en Cascada',
        tech: 'DINOv2-Small ONNX + Árbitro VLM',
        detail: 'Identifica las 6 clases documentales y filtra hojas intrusas usando distancia Mahalanobis/Coseno.',
      },
      {
        step: '03',
        name: 'Extracción Híbrida OCR + VLM',
        tech: 'RapidOCR 2D GPU + Qwen2.5-VL 7B',
        detail: 'Lee tablas impresas verificando sumatorias matemáticas y envía recetas manuscritas al VLM local.',
      },
      {
        step: '04',
        name: 'Cruce Forense & Persistencia',
        tech: 'Pydantic v2 + Vademécum + PostgreSQL 16',
        detail: 'Valida trazabilidad ANMAT, fechas y montos, guardando el dictamen indexado para consulta web en ~2 ms.',
      },
    ],
    architectureSpecs: [
      { layer: 'Frontend Web', detail: 'SPA en React 19 + TanStack Query, bandeja paginada (<25 KB/página) y mesa Split-Screen con visor PDF.' },
      { layer: 'Backend & Concurrencia', detail: 'FastAPI (Python 3.12), validación estricta Pydantic v2 y JobManager con cola Multi-GPU thread-safe.' },
      { layer: 'Base de Datos', detail: 'PostgreSQL 16 con SQLAlchemy 2.0, columnas indexadas + JSONB, extensión pg_trgm e índices GIN.' },
      { layer: 'Seguridad & Privacidad', detail: 'Autenticación JWT HS256 + bcrypt, protección anti Path-Traversal y red privada sin exposición pública.' },
    ],
    stack: ['Python 3.12', 'FastAPI', 'React 19', 'PostgreSQL 16', 'Ollama / Qwen2.5-VL', 'ONNX Runtime', 'SQLAlchemy 2'],
  },
  {
    id: 'hosco',
    code: 'PROD-02',
    title: 'HOSCO — E-Commerce & Backoffice ERP de Taller',
    subtitle: 'Tienda online de indumentaria y sistema interno de stock, cobros y producción',
    status: 'En Producción',
    accent: 'cyan',
    problem:
      'Una marca de indumentaria independiente necesitaba vender online sin perder entre 4% y 8% de margen en comisiones de pasarelas, evitando sobreventas cuando varios clientes compran al mismo tiempo y llevando al día el stock real del taller (remeras lisas por corte y planchas de estampado).',
    solution:
      'E-commerce completo acompañado de un backoffice administrativo a medida: controla stock con doble contador transaccional, gestiona molderías independientes, concilia transferencias bancarias de forma automática y opera con correo propio y alertas instantáneas de pedidos.',
    highlights: [
      'Cobros con 0% de comisión: transferencias directas conciliadas por un worker en modo Smart Sleep contra la API de Mercado Pago.',
      'Motor anti-sobreventa de doble contador (stock físico vs. reservado con expiración automática) y Kardex inmutable.',
      'ERP interno estilo planilla para inventario de remeras físicas de taller, planchas DTF y pedidos bajo confección.',
      'Envío de códigos OTP y mails de compra desde servidor de correo propio (Stalwart JMAP) + alertas en vivo de pedidos entrantes por Bot de Telegram.',
    ],
    metrics: [
      { metric: '0%', detail: 'Comisión por venta cobrada' },
      { metric: 'Doble Contador', detail: 'Cero sobreventas en drops' },
      { metric: 'JMAP + Bot', detail: 'Mails propios y alerta de pedidos' },
    ],
    pipelineSteps: [
      {
        step: '01',
        name: 'Checkout & Reserva de Stock',
        tech: 'Transacción Prisma (TTL 2h / 24h)',
        detail: 'Bloquea temporalmente la prenda en reservedStock en una sola operación de base de datos, evitando que dos personas compren la última unidad a la vez.',
      },
      {
        step: '02',
        name: 'Conciliación Smart Sleep',
        tech: 'Worker Mercado Pago (0% comisión)',
        detail: 'Solo se despierta si hay órdenes pendientes; consulta transferencias entrantes con filtro anti-replay y acredita el pago solo.',
      },
      {
        step: '03',
        name: 'Kardex & Alerta de Pedido',
        tech: 'StockMovement + Bot de Telegram',
        detail: 'Descuenta stock físico, asienta el movimiento auditable y envía al instante por Telegram los ítems, talles y datos del nuevo pedido.',
      },
      {
        step: '04',
        name: 'Mails con Dominio Propio',
        tech: 'Stalwart Mail Server (JMAP HTTP)',
        detail: 'Despacha automáticamente al cliente los códigos OTP y los correos de confirmación, pago acreditado y envío.',
      },
    ],
    architectureSpecs: [
      { layer: 'Frontend Tienda & Admin', detail: 'SPA en React 18 + Vite 6 + Tailwind CSS, galerías dinámicas por moldería (Oversize/Recto) y backoffice protegido.' },
      { layer: 'API & Procesamiento', detail: 'Node.js (ESM) + Express 5 (58 endpoints), compresión automática de fotos de catálogo a WebP mediante Sharp.' },
      { layer: 'Datos & Consistencia', detail: 'Prisma ORM 6 sobre SQLite (14 modelos declarativos), triggers SQL de limpieza y rutina proactiva autoExpirePendingOrders.' },
      { layer: 'Seguridad & Auth', detail: 'JWT por roles (CUSTOMER, STAFF, ADMIN), OTP de 6 dígitos hasheado con SHA-256 (TTL 15m) y validación temporal de pagos.' },
    ],
    stack: ['React 18', 'Node.js', 'Express 5', 'Prisma ORM', 'SQLite', 'Sharp WebP', 'Stalwart JMAP'],
  },
];

export const labProjects = [
  {
    id: 'fletemania',
    code: 'PLAN-01',
    title: 'FleteManía — Plataforma Geoespacial de Fletes',
    coAuthor: 'Proyecto en conjunto con mi amigo',
    status: 'En Planificación · Diseño de MVP',
    description:
      'Próximo proyecto que estamos gestando para unir de forma simple y centralizada a fleteros y usuarios. Tras armar un primer mockup exploratorio para bajar la idea a tierra y definir las pantallas, estamos estructurando desde cero cómo será el desarrollo formal del MVP: registro de fleteros (vehículo, precio, horarios y zonas) y buscador de traslados de punto A a punto B.',
    technicalPoints: [
      'Desarrollo del backend planificado desde cero en C# con .NET bajo una arquitectura limpia y bien estructurada.',
      'Diseño de motor geoespacial con PostgreSQL + PostGIS para filtrar fleteros disponibles según radio de cobertura origen-destino.',
      'Esquema previsto de reputación verificada: generación de códigos QR temporales al finalizar cada flete para evitar reseñas falsas.',
      'Hoja de ruta proyectada por etapas: iniciar con directorio y búsqueda inteligente por zona, escalando hacia reservas directas de horarios en la app.',
    ],
    stack: ['C#', '.NET', 'PostgreSQL + PostGIS', 'React', 'Docker'],
  },
];

export const homelabData = {
  title: 'Infraestructura Física, Homelab & IA Local',
  lead: 'No solo escribimos código: junto a un amigo mantenemos nuestro propio servidor montado en un rack chico, priorizando hostear nuestras aplicaciones, bases de datos, mails y modelos de IA en hardware propio.',
  nodes: [
    {
      id: 'rack',
      tag: 'BARE-METAL / LINUX',
      title: 'Servidor Propio en Rack & Linux',
      description:
        'Rack doméstico en evolución constante corriendo Debian GNU/Linux. Aloja en producción la tienda web, las bases de datos y los entornos de prueba, administrando contenedores y servicios del sistema.',
      items: ['Debian Linux', 'Docker Compose', 'PostgreSQL'],
    },
    {
      id: 'ai-local',
      tag: 'LOCAL GPU INFERENCE',
      title: 'Modelos de IA Locales Bajo Demanda',
      description:
        'Descargamos y levantamos distintos modelos abiertos según lo que requiera cada tarea sin pagar tokens en la nube. Para auditar facturas médicas levantamos Qwen2.5-VL de 7B parámetros junto a modelos livianos en ONNX.',
      items: ['Qwen2.5-VL 7B', 'Ollama / llama.cpp', 'ONNX Runtime GPU'],
    },
    {
      id: 'mail-net',
      tag: 'CORREO TRANSACCIONAL',
      title: 'Sistema de Correo con Dominio Propio',
      description:
        'Montamos nuestra propia infraestructura de correo para despachar mails transaccionales, notificaciones de pedidos y códigos de verificación bajo nuestro propio dominio mediante conectores HTTP/SMTP.',
      items: [],
    },
    {
      id: 'games',
      tag: 'GAME SERVERS & LAB',
      title: 'Servidores de Juegos Auto-Administrados',
      description:
        'Levantamos nuestros propios servidores dedicados para jugar con amigos, configurando encendido y apagado manual bajo demanda para convivir sin fricción con los servicios en producción.',
      items: ['Servidores Dedicados', 'Control manual systemd'],
    },
  ],
};

export const methodologyData = {
  title: 'Ingeniería Asistida por IA',
  subtitle:
    'Mis proyectos principales fueron construidos apalancándome de lleno en inteligencia artificial bajo una estructura rigurosa de documentación y validación técnica.',
  pillars: [
    {
      code: '01',
      title: 'Especificación Viva (02-DOCS)',
      text: 'Cada proyecto tiene su arquitectura, esquema de datos y contratos de API documentados como fuente única de verdad antes de tocar código.',
    },
    {
      code: '02',
      title: 'Decisiones de Arquitectura (ADRs)',
      text: 'Cada problema real (evitar sobreventas, bajar tiempos de GPU, eliminar comisiones) se diseña y registra evaluando pros, contras y métricas.',
    },
    {
      code: '03',
      title: 'Verificación & Suites de Prueba',
      text: 'Scripts de salud, pruebas automatizadas y benchmarks con casos bordes reales aseguran que lo generado funcione de verdad en producción.',
    },
  ],
};

export const experienceData = [
  {
    period: 'Mayo 2026 – Septiembre 2026',
    role: 'Data Entry Specialist — Quality Control & Operations',
    company: 'Bandit / Hotel Speaker (Contractor)',
    bullets: [
      'Gestión, verificación y despacho de respuestas en portales OTA (Booking, Expedia, TripAdvisor, Ctrip).',
      'Control de calidad en publicaciones asegurando correspondencia idiomática y estándares operativos.',
      'Monitoreo, seguimiento y reporte de incidencias técnicas del sistema (categorizaciones erróneas y fallas de carga).',
      'Procesamiento y depuración de registros cancelados para mantener la integridad del flujo de información.',
    ],
  },
  {
    period: 'Octubre 2025 – Noviembre 2025',
    role: 'Data Entry (Práctica Profesionalizante)',
    company: 'Gurpi',
    bullets: [
      'Gestión y actualización de bases de datos de activos y clientes mediante Google Sheets y sistemas internos.',
      'Optimización de procesos desarrollando macros en Google Apps Script para recolección eficiente de datos.',
      'Auditoría de documentación técnica y control de inventarios en entornos de alta rotación.',
    ],
  },
  {
    period: 'Junio 2023 – Agosto 2023',
    role: 'Programador Freelance',
    company: 'Workana',
    bullets: [
      'Desarrollo de bots de automatización para Discord integrando bases de datos para membresías y roles.',
      'Scripts en Python con Selenium para descarga automatizada y organización de archivos desde portales privados.',
    ],
  },
];

export const educationData = [
  {
    period: '2026 – Presente',
    degree: 'Ingeniería en Sistemas de Información',
    institution: 'UTN — Facultad Regional Buenos Aires (FRBA)',
  },
  {
    period: '2023 – 2025',
    degree: 'Técnico en Computación',
    institution: 'E.E.S.T. N° 32 "José de San Martín"',
  },
];

export const skillsMatrix = [
  {
    category: 'Lenguajes & Datos',
    items: ['Python', 'JavaScript', 'SQL (PostgreSQL / SQLite)', 'HTML & CSS Modules'],
  },
  {
    category: 'Frameworks & Herramientas',
    items: ['React & Vite', 'FastAPI', 'Node.js & Express', 'Prisma ORM', 'Selenium', 'Google Apps Script'],
  },
  {
    category: 'Infraestructura & IA',
    items: ['Linux (Debian)', 'Docker & Compose', 'Git / GitHub', 'Ollama / VLMs', 'ONNX Runtime'],
  },
];
