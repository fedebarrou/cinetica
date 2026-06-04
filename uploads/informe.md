::cover::
brand: Cinetica S.A.
url: https://cineticasa.com.ar
subtitle: Auditoría de SEO & GEO
date: 4 de junio de 2026
read_until: Datos del sitio analizados el 4 de junio de 2026
::end::

# Resumen ejecutivo

Cinetica tiene una base sana —HTTPS, contenido propio sobre sus servicios y datos
de contacto completos— pero su web desaprovecha el posicionamiento por tres fallos
estructurales: **no tiene meta description, carece de un H1 y no incluye ningún dato
estructurado (schema)**. Eso la deja por detrás de los competidores mejor optimizados
del sector y, sobre todo, casi invisible para los motores de IA generativa.

::scorecard::
SEO Técnico: 48
SEO Contenido: 52
GEO: 40
Competencia: 55
Global: 48
::end::

Un **48/100** es un punto de partida con mucho recorrido: la mayoría de las carencias
son de configuración (no de rediseño), así que se pueden corregir rápido y con alto
impacto en pocas semanas.

# 1. SEO Técnico — 48/100

El sitio es rastreable e indexable, pero le faltan señales básicas que Google espera
y que sus competidores ya tienen. Construido sobre WordPress con el tema **Divi 3.0.106**
(una versión de 2018), lo que sugiere falta de mantenimiento técnico y posibles
problemas de rendimiento y seguridad.

| Señal | Estado | Detalle |
|---|---|---|
| HTTPS | ✓ | Certificado válido |
| Title | ⚠ | 43 car., correcto en longitud pero sin keywords de servicio |
| Meta description | ✗ | Ausente (Google la inventa por ti) |
| H1 | ✗ | La home no tiene ningún H1 |
| Canonical | ✓ | Presente |
| Sitemap.xml | ✗ | Devuelve 404; no declarado en robots.txt |
| Viewport | ⚠ | Presente pero bloquea el zoom (user-scalable=0) |
| Alt en imágenes | ✗ | Solo 3 de 15 imágenes tienen alt (20%) |

::finding:: Crítico
**Sin meta description** — La home no define `<meta name="description">`, así que Google
genera un fragmento automático y pierdes el control de cómo apareces en los resultados.
*Recomendación:* Escribir una descripción de 140-160 caracteres con las keywords reales:
"Gestión de gas y energía, eficiencia energética y mantenimiento eléctrico MT/BT para
industria. +140 clientes. Cinetica S.A.".
::end::

::finding:: Alto
**La home no tiene H1** — Solo hay encabezados H2. El H1 es la señal jerárquica más
importante para Google y los lectores de pantalla.
*Recomendación:* Convertir el titular principal en un H1 descriptivo, p. ej.
"Asesoramiento y gestión integral de energía y gas natural".
::end::

::finding:: Alto
**No hay sitemap.xml** — La URL `/sitemap.xml` devuelve 404 y robots.txt no lo declara.
Dificulta el rastreo y la indexación completa.
*Recomendación:* Activar el sitemap (Yoast/Rank Math o el propio Site Kit) y añadir
`Sitemap: https://cineticasa.com.ar/sitemap.xml` en robots.txt.
::end::

::finding:: Medio
**Imágenes sin texto alternativo** — 12 de 15 imágenes no tienen atributo `alt`.
Se pierde SEO de imágenes y accesibilidad.
*Recomendación:* Añadir alt descriptivo a cada imagen de servicio (termografía, MT/BT,
energías renovables, etc.).
::end::

::finding:: Medio
**Tema Divi desactualizado (v3.0.106, de 2018)** — Implica riesgos de rendimiento,
compatibilidad y seguridad, y suele penalizar Core Web Vitals.
*Recomendación:* Actualizar WordPress, tema y plugins; medir con PageSpeed Insights y
optimizar imágenes (varias superan 1 MB).
::end::

::finding:: Bajo
**El viewport bloquea el zoom** — `maximum-scale=1.0, user-scalable=0` impide ampliar
en móvil; es un problema de accesibilidad.
*Recomendación:* Permitir el zoom quitando esos parámetros del viewport.
::end::

# 2. SEO de Contenido — 52/100

El contenido es real y específico del negocio (asesoramiento energético, gas natural,
energía eléctrica, obras y mantenimiento, eficiencia, ISO 50.001, renovables) y aporta
cifras de autoridad útiles ("+140 clientes", "+100 subestaciones 7x24", "21.000 MWh").
El problema es la **arquitectura de una sola página**: todos los servicios viven en la
home con enlaces de ancla (#), de modo que Google solo tiene **una URL** para posicionar
seis temas distintos que compiten entre sí.

| Aspecto | Estado | Detalle |
|---|---|---|
| Volumen (home) | ⚠ | 616 palabras para 6 áreas de servicio |
| Arquitectura | ✗ | Una sola página; sin URLs por servicio |
| Keywords en title/H1 | ✗ | No se mencionan "energía", "gas", "eficiencia" |
| Frescura / blog | ⚠ | Solo 2 noticias de 2023, sin actualización |
| Señales de confianza | ✓ | Contacto, dirección, LinkedIn, "Quiénes somos" |

::finding:: Alto
**Una sola página para seis servicios** — "Asesoramiento energético", "Gas natural",
"Energía eléctrica", "Obras & mantenimiento", "Eficiencia energética" y "Energías
renovables" comparten la misma URL. Ninguna puede posicionar bien por su keyword.
*Recomendación:* Crear una página dedicada por servicio (`/asesoramiento-energetico`,
`/mantenimiento-electrico`, etc.), cada una con su title, H1 y contenido propio.
::end::

::finding:: Medio
**Title y encabezados sin intención de búsqueda** — El title "Inteligencia a su servicio"
es de marca, no de búsqueda: nadie busca eso. Falta el vocabulario que usan los clientes
("compra de gas a boca de pozo", "MEM", "termografía", "ISO 50001").
*Recomendación:* Reescribir title y encabezados con esos términos reales.
::end::

::finding:: Medio
**Contenido estático y desactualizado** — Las únicas noticias son del verano 2023.
La frescura es señal de relevancia para Google y para la IA.
*Recomendación:* Publicar casos de éxito y notas técnicas con regularidad (aunque sea
mensual) para alimentar autoridad temática.
::end::

::finding:: Bajo
**Encabezado "Mediciones" duplicado** — Aparece dos veces seguidas con el mismo contenido.
*Recomendación:* Eliminar el duplicado para limpiar la estructura.
::end::

# 3. GEO — Optimización para IA generativa — 40/100

GEO mide si herramientas como **ChatGPT, Perplexity o Google AI Overviews** citarían a
Cinetica al responder "¿quién gestiona compra de gas y energía para industria en
Argentina?". Hoy es poco probable: la web no entrega las señales que esos motores usan
para entender y confiar en una entidad. La buena noticia es que el contenido está en el
HTML (no depende de JavaScript), así que los crawlers de IA pueden leerlo; el problema
es que no está estructurado ni marcado.

| Eje GEO | Estado | Detalle |
|---|---|---|
| Datos estructurados (schema) | ✗ | Cero JSON-LD; sin Organization ni LocalBusiness |
| Open Graph | ✗ | Sin OG: malas previews y entidad débil |
| Contenido legible por IA | ✓ | Texto en HTML, no SPA |
| Acceso a crawlers de IA | ✓ | robots.txt no bloquea GPTBot/PerplexityBot |
| Claridad de entidad | ⚠ | El title no dice a qué se dedica la empresa |
| Datos citables | ⚠ | Tiene cifras, pero sin formato extraíble (FAQ/listas) |

::finding:: Crítico
**Cero datos estructurados (JSON-LD)** — Pese a tener nombre, dirección (Andonaegui 3555,
CABA), teléfonos y email, nada de eso está marcado con Schema.org. Es la mayor carencia
GEO y, a la vez, la más fácil de resolver.
*Recomendación:* Añadir JSON-LD de `Organization` + `LocalBusiness` con NAP completo,
y `Service` para cada servicio. Es exactamente lo que MPS Controls y Solenergia ya tienen.
::end::

::finding:: Alto
**Sin Open Graph ni identidad de marca clara** — No hay etiquetas OG, y el title
("Inteligencia a su servicio") no explica qué hace la empresa. Los modelos construyen la
"entidad Cinetica" a partir de esas señales.
*Recomendación:* Añadir OG (title, description, image) y dejar claro en las primeras
líneas QUIÉN es Cinetica, QUÉ ofrece y PARA QUIÉN.
::end::

::finding:: Medio
**Contenido poco citable** — La información está en prosa; falta el formato que la IA
extrae mejor (preguntas frecuentes, listas de "qué incluye cada servicio", definiciones).
*Recomendación:* Añadir una sección de FAQ y convertir cifras clave en afirmaciones
autónomas y verificables.
::end::

::finding:: Bajo
**Sin llms.txt** — Práctica emergente para guiar a los rastreadores de IA.
*Recomendación:* Publicar un `/llms.txt` con un resumen de la empresa y enlaces clave.
::end::

# 4. Competencia — 55/100

Se auditaron seis competidores argentinos del rubro (gestión de energía y gas,
eficiencia, mantenimiento eléctrico). Cinetica queda **en la zona media**: supera a varios
en fundamentos (canonical, HTTPS) pero va por detrás de los dos mejor optimizados,
**Solenergia y MPS Controls**, que son justamente los únicos con schema y Open Graph —
las dos carencias más graves de Cinetica.

| Empresa | Title | Meta desc | H1 | Schema | Open Graph | Alt imág. |
|---|---|---|---|---|---|---|
| **Cinetica** | 43c, sin kw | ✗ | ✗ 0 | ✗ | ✗ | 20% |
| Solenergia | 57c ✓ | ✓ | ✓ 1 | ✓ | ✓ | 94% |
| MPS Controls | 50c ✓ | ✓ | ⚠ 12 | ✓ | ✓ | 81% |
| Genmat | 56c ✓ | ✗ | ✗ 0 | ✗ | ✗ | 81% |
| GME | 32c | ✗ | ⚠ 9 | ✗ | ✗ | sin HTTPS |
| ECS | 35c | ✗ | ⚠ 2 | ✗ | ✗ | sin canonical |
| Contegas | 15c ✗ | ✗ | ✗ 0 | ✗ | ✗ | 0% |

**Dónde pierde Cinetica:** Solenergia y MPS Controls la superan en lo que más mueve la
aguja hoy —meta description, H1, schema y Open Graph—. Solenergia, además, tiene un H1
perfecto y 94% de cobertura de alt.

**Dónde tiene ventaja:** frente a Contegas (title genérico, 0% alt, sin headings), ECS
(sin canonical) y GME (¡sin HTTPS!), Cinetica parte con mejores fundamentos y más
contenido de marca. El sector en general está poco optimizado en GEO: **quien implemente
schema y contenido por servicio primero, se queda con la visibilidad en IA**. Esa ventana
sigue abierta.

# Plan de acción priorizado

## Quick wins (1-2 semanas · alto impacto / bajo esfuerzo)
1. Añadir **meta description** a la home con keywords reales — *Impacto: alto · Esfuerzo: bajo*
2. Definir un **H1** descriptivo en la home — *Impacto: alto · Esfuerzo: bajo*
3. Implementar **JSON-LD Organization + LocalBusiness** con NAP — *Impacto: alto · Esfuerzo: bajo*
4. Activar y declarar el **sitemap.xml** — *Impacto: medio · Esfuerzo: bajo*
5. Añadir **alt** a las 12 imágenes que no lo tienen — *Impacto: medio · Esfuerzo: bajo*
6. Añadir etiquetas **Open Graph** (title, description, image) — *Impacto: medio · Esfuerzo: bajo*

## Medio plazo (1-2 meses)
1. Crear una **página por servicio** con su title, H1 y contenido propio.
2. Reescribir title y encabezados con la **terminología de búsqueda** del sector.
3. Añadir una sección de **FAQ** citable por IA.
4. Actualizar WordPress/Divi y **optimizar velocidad e imágenes**.

## Estratégico (trimestre)
1. Plan de **contenidos recurrente** (casos de éxito, notas técnicas) para autoridad temática.
2. Construir **presencia externa** (directorios del sector, prensa, ficha de Google Business)
   para reforzar la entidad de marca ante los motores de IA.
3. Publicar `/llms.txt` y monitorizar menciones en ChatGPT/Perplexity.

# Metodología y límites

Se analizó la home de cineticasa.com.ar y su robots.txt/sitemap mediante navegador real
(HTML renderizado, meta tags y datos estructurados), y se auditaron con el mismo método
seis competidores: Solenergia, MPS Controls, Genmat, GME, ECS y Contegas. Las
puntuaciones son una valoración técnica comparativa, **no** posiciones reales en Google
ni datos de tráfico: para eso se requiere acceso a Google Search Console, Analytics y una
herramienta de rank tracking, que recomendamos conectar como siguiente paso para medir
la evolución tras aplicar las mejoras.
