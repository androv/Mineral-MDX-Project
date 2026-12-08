# androvDEV.com — Impulsado por Mineral MDX

Portal personal, laboratorio de arquitectura frontend y escaparate en vivo de **Mineral**: un motor editorial modular basado en **React, TypeScript y MDX sin base de datos**.

🌐 **Sitio en producción:** [androvDEV.com](https://androvdev.com)

---

## La naturaleza de la idea

Este repositorio nace de una premisa sencilla: un portal profesional no necesita una base de datos compleja ni un CMS pesado para ser rápido, escalable y visualmente cuidado.

**androvDEV.com** unifica en una sola arquitectura tres dimensiones que se retroalimentan constantemente:

1. **Visiones:** Ensayos críticos y análisis sobre arquitectura de software, inteligencia artificial, criterio técnico y el futuro de nuestro oficio.

2. **Viajes:** Crónicas y observación de sistemas en el mundo real. Vivir y recorrer culturas distintas —desde Costa Rica hasta Japón y Europa— moldea cómo observo la fricción cotidiana y cómo diseño soluciones digitales.

3. **Mineral (Dogfooding):** El propio motor que renderiza este sitio es el experimento y el producto. Cada artículo, crónica y portada demuestra en producción cómo estructurar sitios profesionales apoyándose únicamente en MDX y componentes React modulares.

---

## Qué busco con este proyecto

* **Arquitectura limpia y sin sobreingeniería:** Demostrar que con una convención clara de archivos, tipado estricto y componentes bien desacoplados se puede mantener un portal vivo con fricción mínima.

* **Sistema de diseño modular ("bloques LEGO"):** Construir **Mineral** bajo una arquitectura atómica (`atoms`, `molecules`, `layout`) donde los componentes sean 100% ciegos a colores fijos y respondan dinámicamente a tokens semánticos y temas (incluyendo temas estacionales).

* **Transparencia técnica:** Mantener el repositorio público para que colegas, reclutadores y personas interesadas en arquitectura frontend puedan inspeccionar cómo está construido el sitio real, más allá de un currículum estático.

---

## Principios de arquitectura (Mineral)

* **MDX como fuente única de verdad:** Cada archivo `.mdx` define su propio SEO (`meta`), portada (`hero`), tema visual y contenido. No existe una base de datos externa ni catálogos JSON gigantes que se desincronicen.

* **Convención sobre configuración (`:section/:slug.mdx`):** Las secciones y entradas se descubren automáticamente desde `src/content/` a través de un cargador centralizado (`src/lib/content.ts` con `import.meta.glob`). Publicar una nueva crónica o ensayo consiste en añadir un archivo `.mdx` en su carpeta correspondiente.

* **UI agnóstica al color y Mobile-First:** Todos los componentes definen estructura y espaciado *mobile-first*, consumiendo variables semánticas (`bg-m-panel`, `border-m-border`, `text-m-main`, `text-m-sub`, `text-m-accent`) definidas en archivos independientes de tema (`src/styles/themes/`).

* **Interceptación semántica de Markdown:** El contenido se escribe en Markdown limpio mientras el diccionario central (`MineralComponents.tsx`) mapea cada etiqueta hacia átomos y moléculas reutilizables (párrafos, encabezados en bloque, listas, citas, bloques de código, imágenes y galerías).

---

## Stack tecnológico

* **Core:** React + TypeScript + Vite
* **Contenido:** MDX (`@mdx-js/rollup`, `@mdx-js/react`)
* **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`) + Variables CSS semánticas
* **Enrutado:** React Router
* **Despliegue:** Vercel

---

## Estructura general

```text
src/
 ┣ components/
 ┃ ┣ atoms/                    # Primitivas base HTML/MDX (Heading, Paragraph, Link, Image, CodeBlock, InlineCode, Blockquote, Divider)
 ┃ ┣ molecules/                # Piezas compuestas y bloques enriquecidos (HeadingBox, List, Hero, Metaline, Card, Gallery, Map)
 ┃ ┣ layout/                   # Estructura general, navegación, SEO y vistas (SiteLayout, MineralNavbar, MineralFooter, SeoHead, HomePage, PostPage, ViajesLandingPage, VisionesLandingPage)
 ┃ ┗ MineralComponents.tsx     # Diccionario central de componentes MDX
 ┣ content/                  # Fuente de verdad en MDX (index.mdx, visiones/, viajes/)
 ┣ data/
 ┃ ┗ navigation.json           # Configuración ligera de navegación y rutas estándar
 ┣ lib/
 ┃ ┗ content.ts                # Cargador centralizado de contenido MDX (import.meta.glob)
 ┣ server/
 ┃ ┗ mdxPageLoader.ts          # Utilidad de carga de páginas MDX orientada a servidor / SSR
 ┣ styles/
 ┃ ┗ themes/                   # Contrato de temas independientes (mineral-dark, mineral-light, navidad-light, etc.)
 ┣ types/
 ┃ ┗ mineral.ts                # Contratos TypeScript para metadatos y configuración de portada
 ┣ App.tsx                     # Enrutamiento principal
 ┣ index.css                   # Ensamblador de Tailwind v4, tipografía mobile-first y tokens @theme
 ┗ main.tsx                    # Punto de entrada de la aplicación
```

---

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Levantar entorno de desarrollo
npm run dev

# Compilar para producción
npm run build
```

---

## Código vs. Contenido (Propiedad y uso)

Este repositorio es público con fines de transparencia técnica, aprendizaje y portafolio. Ten en cuenta la siguiente distinción:

* **Código fuente (`src/components/`, `src/lib/`, `src/styles/`, configuración y utilidades):** Disponible públicamente para inspección y referencia técnica.

* **Contenido original (`src/content/` y activos en `public/`):** Todos los textos, ensayos de *Visiones*, crónicas de *Viajes* y fotografías son propiedad de **Andrés Rojas Villalobos** — todos los derechos reservados. No está permitida su reproducción o redistribución sin autorización previa.

---

## Contacto

* **Web:** [androvDEV.com](https://androvdev.com)
* **LinkedIn:** [Andrés Rojas Villalobos](https://www.linkedin.com/in/andresrojasvillalobos/)