# Portafolio IT — Pedro Cazon

Sitio web personal y portafolio técnico de **Pedro Cazon** (Estudiante de Ingeniería en Sistemas de Información en UTN FRBA y Técnico en Computación, Retiro, Buenos Aires).

Diseñado como complemento técnico del CV tradicional para mostrar proyectos reales en producción, proyectos en planificación, infraestructura propia (*Homelab*) y trayectoria laboral.

- **Repositorio:** `https://github.com/Queso-Parmesano/portafolio`
- **Producción (`VpsPhobos`):** Puerto `1818` administrado con **PM2** (`server.mjs`)

---

## 1. Dirección de Diseño

Se adoptó una estética **Split-Screen Editorial** para diferenciarse de las plantillas genéricas de desarrollador:

- **Sin tarjetas ni íconos genéricos:** Cero dependencias de librerías de íconos (`lucide-react` removida); la jerarquía se construye con líneas finas de `1px`, aire y tipografía.
- **Paleta de colores (`src/styles/tokens.css`):**
  - **Modo oscuro por defecto (*Pizarra Nocturna*):** Fondo `#0E1116`, tinte `#151921`, tinta `#E8EAEF` y acento azul acero `#6C9EEB`.
  - **Modo claro alternativo (*Papel Piedra*):** Fondo descansado `#E3E1DB`, tinta `#17191E` y acento `#2456A6`.
- **Tipografía:** `Newsreader` (serif editorial con itálicas para títulos), `Inter` (lectura) e `IBM Plex Mono` (índices, fechas, stack y métricas con `tabular-nums`).
- **Detalles de UI:** Scrollbar personalizada minimalista en azul oscuro (`#263D61`) sin track blanco, barra lateral izquierda fija con *scroll-spy* en escritorio (y barra de salto rápida fija en móvil), y despliegue animado (`grid-template-rows: 0fr → 1fr`) para las especificaciones técnicas de cada proyecto.

---

## 2. Estructura del Contenido

Toda la información está centralizada en [`src/data/portfolioData.js`](src/data/portfolioData.js):

- **Columna Izquierda Fija (`SidebarRail`):** Nombre, ubicación (`Retiro, Buenos Aires`), cambio de tema, bio profesional, índice vivo con seguimiento de scroll, `Stack foco` (`Python · JS · React · SQL · Linux · IA`) y contacto directo (email con botón `[copiar]` y teléfono).
- **`01 / Sistemas en producción`:**
  - **AuditIA:** Plataforma web y pipeline multimodal local de auditoría forense de expedientes PDF médicos (+3.510 facturas auditadas, ONNX `PP-LCNet` + `DINOv2` + `RapidOCR` 2D + `Qwen2.5-VL 7B`, PostgreSQL 16). Incluye desplegable técnico con flujo de 4 pasos y especificaciones por capa.
  - **HOSCO:** E-commerce y backoffice ERP de taller para marca de indumentaria (0% comisión mediante worker *Smart Sleep* de Mercado Pago, motor anti-sobreventa de doble contador + Kardex, planillas de taller, correo propio Stalwart JMAP y alertas de pedidos entrantes por Bot de Telegram). Incluye desplegable técnico completo.
- **`02 / En planificación`:**
  - **FleteManía:** Próximo proyecto en conjunto con mi amigo, actualmente en etapa de definición pre-MVP tras un mockup exploratorio inicial, proyectado para construirse desde cero en **C# / .NET**, **PostgreSQL + PostGIS** y **React**.
- **`03 / Homelab & IA`:**
  - Servidor físico propio en rack (Debian Linux, Docker Compose, PostgreSQL), ejecución local de modelos de IA bajo demanda (`Qwen2.5-VL 7B`, Ollama / `llama.cpp`, ONNX Runtime GPU), sistema de correo transaccional con dominio propio (HTTP/SMTP) y servidores dedicados de juegos con control manual vía `systemd`.
  - Bloque metodológico sobre **Ingeniería Asistida por IA** (`02-DOCS`, ADRs y suites de validación).
- **`04 / Trayectoria & stack`:**
  - Experiencia laboral (Bandit / Hotel Speaker, Gurpi, Freelance Workana), educación (UTN FRBA, E.E.S.T. N° 32) y matriz de habilidades e idiomas.

---

## 3. Arquitectura del Proyecto

```text
Portafolio/
├── index.html                  # Fuentes editoriales y metadata SEO
├── package.json                # React 19 + Vite 6 (cero dependencias de UI extra)
├── vite.config.js              # Puerto local 5180
├── server.mjs                  # Servidor Node nativo (dist/ + proxy seguro Umami)
├── .env.example                # Plantilla de variables de entorno
└── src/
    ├── main.jsx                # Bootstrap React + initAnalytics()
    ├── App.jsx / .module.css   # Layout Split-Screen + IntersectionObserver scroll-spy
    ├── data/
    │   └── portfolioData.js    # Fuente única de contenido
    ├── services/
    │   └── analytics.js        # Cliente Umami + eventos personalizados
    ├── styles/
    │   ├── tokens.css          # Variables de temas oscuro/claro y tipografía
    │   └── global.css          # Reset, scrollbar personalizada y accesibilidad
    └── components/
        ├── SidebarRail/        # Columna izquierda fija + barra móvil
        ├── SectionHeader/      # Encabezados numerados (01..04)
        ├── Projects/           # Casos en producción (con desplegable técnico) y Planificación
        ├── Homelab/            # Tabla editorial de infraestructura y método IA
        └── Experience/         # Experiencia, educación y habilidades
```

---

## 4. Analítica Self-Hosted (Umami)

El portafolio integra el **Umami** autohosteado en `VpsPhobos` (`127.0.0.1:3000`) sin exponer el panel de administración a Internet:

- **`server.mjs`** sirve el build estático `dist/` en el puerto `1818` y proxea **únicamente**:
  - `GET /stats/script.js` → `http://127.0.0.1:3000/script.js`
  - `POST /stats/api/send` → `http://127.0.0.1:3000/api/send`
- **`src/services/analytics.js`** inyecta el script automáticamente si existe `VITE_UMAMI_WEBSITE_ID` en `.env` y registra eventos personalizados:
  - `ver_arquitectura` (`{ project: 'auditia' | 'hosco' }`)
  - `copiar_email`, `click_email`, `click_telefono`

---

## 5. Desarrollo y Despliegue

### Local
```bash
npm install
npm run dev       # http://localhost:5180
npm run build     # Compila dist/
```

### Producción (`VpsPhobos`)
En `/var/www/portafolio/.env` debe existir `VITE_UMAMI_WEBSITE_ID=<uuid>`.

Para actualizar tras un `git push`:
```bash
ssh VpsPhobos "cd /var/www/portafolio && git pull && npm run build && pm2 restart portafolio"
```
