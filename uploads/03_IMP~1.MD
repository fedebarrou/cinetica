::cover::
brand: Cinetica S.A.
url: https://cineticasa.com.ar
subtitle: Implementación y arquitectura del rediseño
date: 4 de junio de 2026
read_until: Documento técnico para el equipo de desarrollo
::end::

# Punto de partida

La web actual es **WordPress con el tema Divi 3.0.106** (de 2018) y un **portal de clientes
en `login.php`** (PHP). El encargo es un **rediseño** del sitio, y a la vez una decisión
sobre **qué stack** usar de aquí en adelante. Para no mezclar conceptos, este documento
trata por separado tres piezas que son decisiones independientes:

| Pieza | Qué es | Decisión |
|---|---|---|
| A. Frontend público | El sitio que ve cualquiera (rediseño) | Cómo se renderiza: clave para SEO/GEO |
| B. Backend + base de datos | La lógica y los datos | Lenguaje del servidor y modelo de datos |
| C. Portal de clientes | La zona privada tras login | App autenticada que consume el backend |

> La regla que ordena todo: el **sitio público necesita SEO/GEO**, el **portal no**.
> Esa diferencia define la tecnología correcta para cada pieza.

# A. Frontend público (el rediseño)

## El requisito que manda: render en servidor
La auditoría penalizó la invisibilidad para Google y la IA. La causa raíz técnica de ese
problema, cuando ocurre, es renderizar el contenido **en el navegador** (SPA): el crawler
recibe un HTML vacío. Por eso el sitio público debe entregar el **HTML ya construido desde
el servidor** (SSR) o **pre-generado** (SSG), con sus meta tags, datos estructurados y una
URL por servicio.

## Opciones de frontend

| Opción | SEO/GEO | Cuándo conviene |
|---|---|---|
| **Next.js** (App Router, SSR/SSG) | Excelente | Sitio + portal + API en un solo stack. Recomendado |
| **Astro** | Excelente | Sitio mayormente de contenido; muy rápido y simple |
| React **CRA / Vite** (SPA pura) | Malo para el público | Solo para el portal tras login, no para el sitio público |

::finding:: Alto
**No usar una SPA pura (CRA/Vite) para el sitio público** — Reproduce exactamente el
problema que la auditoría marcó: contenido invisible para Google y los crawlers de IA.
*Recomendación:* Next.js o Astro para lo público; reservar React/Vite para el portal.
::end::

## Recomendación de frontend
**Next.js** es la opción más versátil: cubre el sitio público con SSR/SSG (ideal para
SEO/GEO) y, si se quiere, también el portal y la API en el mismo proyecto. Si el sitio
fuera casi todo contenido y se prefiere simplicidad, **Astro** es una alternativa
excelente y aún más liviana.

# B. Backend y base de datos

Es una decisión **separada del frontend**. El frontend público puede ser Next.js o Astro
y, por detrás, el backend puede ser de varios tipos:

## Opciones de backend

| Backend | Lenguaje | Cuándo conviene |
|---|---|---|
| **Next.js full-stack** (Route Handlers) | TypeScript/JS | Un solo stack para todo; menos piezas que mantener |
| **Laravel** | PHP | Si se reutiliza lógica del `login.php` o el equipo domina PHP |
| **Express / Node** | TypeScript/JS | API ligera y desacoplada, combinable con React/Vite |

Las tres son válidas. La elección depende del equipo: si quien desarrolla trabaja en
**JS/TS**, Next.js full-stack o Express minimizan cambios de contexto; si hay base y
preferencia por **PHP**, Laravel es robusto y trae autenticación y ORM (Eloquent) de fábrica.

## Base de datos: el punto a consensuar
Una aclaración importante: WordPress **hoy ya usa una base SQL (MySQL)** por debajo. Así
que la decisión real no es "salir de SQL", sino **elegir el modelo de datos** del nuevo
portal según lo que va a guardar.

| Tipo | Ejemplos | Encaje con el portal de Cinetica |
|---|---|---|
| **Relacional (SQL)** | PostgreSQL, MySQL | Clientes, consumos, facturas, alarmas → datos muy relacionados. **Mejor encaje** |
| **NoSQL (documental)** | MongoDB, Firebase | Esquema flexible; útil si los datos son poco estructurados |

::finding:: Medio
**Para un portal con consumos y facturación, lo relacional suele encajar mejor** — Los
datos del portal B2B (clientes ↔ medidores ↔ consumos ↔ facturas) son inherentemente
relacionales y se consultan por períodos.
*Recomendación:* **PostgreSQL** como opción por defecto (sólido, con soporte JSON cuando
haga falta). MongoDB es defendible si el equipo lo prefiere, pero conviene justificarlo
por el tipo de datos, no por evitar SQL.
::end::

Capa de acceso recomendada: **Prisma** (con Next.js o Express) o **Eloquent** (con
Laravel). Simplifican consultas y migraciones.

# C. El portal de clientes (migrar `login.php`)

El portal vive tras autenticación, así que **no necesita SEO** y puede priorizar ser una
app dinámica y ágil. Aquí **sí** encaja React (Vite) como SPA consumiendo la API.

Puntos de la migración:

- Reemplazar el `login.php` por **autenticación moderna**: contraseñas con hashing fuerte,
  sesiones o tokens (JWT), control de acceso por rol. *(La implementación de seguridad y el
  manejo de credenciales corresponde al equipo de desarrollo; este documento solo define el
  enfoque.)*
- Exponer los datos del portal vía **API** (la del backend elegido en el punto B).
- Mantener la **identidad visual** del sitio público para que el cliente perciba una sola
  marca.
- Migrar los datos del portal actual al nuevo modelo de datos con un script de migración y
  pruebas antes de cortar.

# Arquitecturas recomendadas (elegir una)

::finding:: Bajo
**Opción A — Un solo stack (recomendada para empezar)**
Next.js (sitio público SSR/SSG + portal + API) · PostgreSQL · Prisma.
Menos piezas, despliegue simple, excelente SEO. Ideal si el desarrollo es en JS/TS.
::end::

::finding:: Bajo
**Opción B — Frontend desacoplado + backend PHP**
Astro o Next (público) · Laravel (API + auth) · MySQL/PostgreSQL · portal en React/Vite.
Conviene si se reutiliza lógica PHP del `login.php` o el equipo domina Laravel.
::end::

::finding:: Bajo
**Opción C — Desacoplado en JS**
Astro o Next (público) · Express/Node (API) · PostgreSQL · portal en React/Vite.
Máxima separación de responsabilidades; buen punto medio.
::end::

# Cómo el nuevo stack resuelve los hallazgos de la auditoría

| Hallazgo de la auditoría | Cómo lo resuelve el rediseño |
|---|---|
| Sin meta description / sin H1 | Plantillas con `<head>` y H1 por página (Next/Astro) |
| Sin datos estructurados (schema) | JSON-LD generado por plantilla (Organization, LocalBusiness, Service) |
| Una sola página para 6 servicios | Ruta y página propia por servicio (`/eficiencia-energetica`, etc.) |
| Sin sitemap.xml | Sitemap automático del framework |
| Contenido invisible para IA (riesgo SPA) | SSR/SSG entrega HTML completo a los crawlers |
| Imágenes sin alt / pesadas | Componente de imagen optimizada + alt obligatorio |
| Divi 3.0.106 lento/desactualizado | Stack moderno, sin la carga de un tema legacy |

# Plan de implementación por fases

1. **Definición (semana 1):** elegir arquitectura (A/B/C) y modelo de datos junto al equipo.
2. **Frontend público (semanas 2–4):** maquetar el rediseño con páginas por servicio,
   SEO/GEO técnico y datos estructurados desde el día uno.
3. **Backend + datos (en paralelo):** modelar la base, API y migración de contenido.
4. **Portal (semanas 4–6):** nueva autenticación, vistas del cliente y migración de datos.
5. **QA y lanzamiento:** redirecciones 301 desde las URLs viejas, pruebas, Search Console,
   medición.

# Decisiones a consensuar con el equipo de desarrollo

Para alinear con el otro programador antes de arrancar:

- ¿El equipo se siente más cómodo en **JS/TS** (Next/Express) o en **PHP** (Laravel)?
- ¿Se reutiliza algo del **`login.php`** actual o se rehace el portal desde cero?
- ¿**PostgreSQL** o hay una razón concreta para NoSQL en este caso?
- ¿Sitio y portal en **un mismo proyecto** (Opción A) o **desacoplados** (B/C)?
- ¿Dónde se aloja (hosting Node/PHP, base gestionada) y cómo se hace el deploy?

> Recomendación de partida: **Opción A (Next.js + PostgreSQL)** por simplicidad y SEO, y
> revisarla solo si el equipo tiene una preferencia fuerte por PHP/Laravel o por desacoplar.
