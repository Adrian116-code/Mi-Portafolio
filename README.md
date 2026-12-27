# Portafolio — Adrian De la Puente

Sitio web personal hecho con Angular para reunir mis proyectos, certificados, tecnologías con las que trabajo y datos de contacto.

**Ver en vivo:** [adrian116-code.github.io/Mi-Portafolio](https://adrian116-code.github.io/Mi-Portafolio/)

---

## Qué incluye

- **Selector de tema (Claro / Oscuro / Sistema):** usa `color-scheme` y `light-dark()` en CSS, guarda la preferencia en `localStorage` y la aplica antes de pintar la página para evitar parpadeos.
- **Proyectos con ficha tipo README:** carrusel hecho con `swiper-element` que despliega el detalle de cada proyecto con captura, resumen, características, tecnologías y enlace a GitHub o demo.
- **Conocimientos y certificados:** tabla de herramientas organizadas por área indicando en qué proyecto las usé, junto a un carrusel de certificados.
- **Diseño responsivo y accesible:** menú móvil que se cierra con la tecla `Escape`, foco visible, soporte para `prefers-reduced-motion`, atributos `aria-*` y tipografía local `Gabarito`.

---

## Proyectos que presenta

| Proyecto | Descripción | Tecnologías | Enlaces |
| --- | --- | --- | --- |
| **E-Commerce Supabase** | Tienda web con usuarios, catálogo, carrito y pedidos | Angular, TypeScript, Supabase, PostgreSQL | [Código](https://github.com/Adrian116-code/proyecto-e-commerce-2026) · [Demo](https://proyecto-e-commerce-2026.pages.dev/home) |
| **RetroJump** | Juego de plataformas 2D, individual o cooperativo local | Unity 6, C# | [Código](https://github.com/Adrian116-code/Retrojump) |
| **Alcamen** | App Android para controlar el inventario de un almacén entre sedes | Java, Android Studio, Room | [Código](https://github.com/Adrian116-code/Alcamen-Proyecto-Final) |
| **SecureFiles** | Aplicación web para cifrar archivos con AES-256-GCM | Python, Flask | [Código](https://github.com/Adrian116-code/Proyecto-Ciberseguridad) |

---

## Capturas

### Vista móvil
<img src="docs/capturas/vista-movil.png" alt="Vista móvil del portafolio en tema claro" width="280">

### Detalle desplegable de proyecto
![Panel desplegable con captura y resumen del proyecto E-Commerce Supabase](docs/capturas/proyecto-readme.png)

---

## Tecnologías

- **Angular 20** (componente standalone y nueva sintaxis de control `@for` / `@if`)
- **TypeScript**
- **HTML5 & CSS3** (`light-dark()`, variables CSS y diseño responsivo)
- **Swiper** (`swiper/element/bundle`)
- **GitHub Pages** (`angular-cli-ghpages`)

---

## Uso local

Requisitos: **Node.js** 20.19 o superior, 22.12 o superior, o 24 en adelante, y **npm**.

```bash
git clone https://github.com/Adrian116-code/Mi-Portafolio.git
cd Mi-Portafolio
npm install
npm start
```

La aplicación quedará disponible en `http://localhost:4200/`.

### Otros comandos

- `npm run build` — genera el compilado de producción en `dist/portafolio/browser`.
- `npm test` — ejecuta las pruebas unitarias con Karma y Jasmine (requiere Google Chrome).
- `npx ng deploy --base-href=/Mi-Portafolio/` — compila y publica el sitio en la rama `gh-pages`.

---

## Estructura

```text
src/
├── index.html      # Metadatos y aplicación del tema guardado
├── styles.css      # Colores, tipografía y estilos globales
├── fonts/          # Tipografía Gabarito
└── app/
    ├── app.ts      # Datos (proyectos, conocimientos, certificados) y lógica
    ├── app.html    # Plantilla de la página
    ├── app.css     # Estilos del componente
    └── app.spec.ts # Pruebas unitarias
public/capturas/    # Imágenes de los proyectos
docs/capturas/      # Imágenes de este README
```

Para agregar un proyecto o certificado, edita las listas `projects` y `certificates` de `src/app/app.ts`.

---

## Contacto

**Adrian De la Puente** — estudiante de Ingeniería de Sistemas, Lima, Perú

[GitHub](https://github.com/Adrian116-code) · [LinkedIn](https://www.linkedin.com/in/de-la-puente-15246425b/)
