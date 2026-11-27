# Alexis Beas — Portfolio

Portfolio personal de Software Developer, construido con Next.js App Router, React, TypeScript y CSS modularizado en un único sistema global de diseño. No utiliza Tailwind ni dependencias de interfaz externas.

## Requisitos

- Node.js 20.9 o posterior
- npm

## Instalación y desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Validación y producción

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Personalización de datos

- `data/profile.ts`: nombre, ubicación, email, LinkedIn, GitHub y ruta del CV.
- `data/experience.ts`: experiencias y períodos opcionales.
- `data/skills.ts`: categorías y tecnologías.
- `data/projects.ts`: proyectos; se muestra el estado de preparación mientras la lista esté vacía.
- `data/content/es.ts`: textos en español. Para sumar inglés, crea un archivo equivalente y conecta un selector de idioma sin cambiar las secciones.

El email, LinkedIn y GitHub configurados en `data/profile.ts` se muestran en la sección de contacto. El CV permanece sin configurar hasta que agregues su PDF dentro de `public/` y completes la ruta, por ejemplo `/cv-alexis-beas.pdf`.

## Arquitectura

```text
app/                    Rutas App Router, metadata y estilos globales
components/             Navegación, tema, iconos y componentes reutilizables
components/sections/    Secciones semánticas de la página
data/                   Perfil y contenido editable
public/                 Icono y archivos estáticos (por ejemplo, el CV)
```

El tema Cyber Future es el predeterminado; Modern Light se puede cambiar desde la navegación y se recuerda en el navegador. El reproductor de música es opcional, comienza pausado y carga `public/nami-lofi.mp3` solo cuando el visitante inicia la reproducción. Las animaciones de entrada usan `IntersectionObserver` y respetan `prefers-reduced-motion`.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. Importa el repositorio desde [Vercel](https://vercel.com/new).
3. Vercel detecta Next.js y configura los comandos de build y despliegue automáticamente.
4. Verifica los datos de contacto y agrega el CV en `public/` antes de publicar, si quieres ofrecer su descarga.

No se requiere configurar variables de entorno para el sitio base.
