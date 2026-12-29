# Portfolio de Pili Marino

Sitio estático en HTML, CSS y JavaScript, con GSAP para las animaciones. Sin frameworks ni paso de compilación.

## Páginas
- `index.html`: inicio.
- `proyectos.html`: lista de proyectos y detalle de los proyectos multimediales (Tinta, Atlas, Wino, Neverland).
- `grafico.html`: detalle de los proyectos gráficos y de los que combinan ambos (Pinta, Casa Fernández Blanco, Antonio González, Memento, Negativo Digital, Mente en Jaque).
- `sobre-mi.html`: presentación, línea del tiempo, herramientas y contacto.

## Cómo editar
- `datos.js`: textos, título, etiquetas e imagen de cada proyecto.
- `grafico.js`: galerías de fotos por proyecto (`GAL`) y libros interactivos (`BOOK`).
- `proyectos.js`: contenido de los proyectos multimediales.
- `estilos.css`, `grafico.css`, `proyectos.css`, `sobre-mi.css`: estilos de cada página.
- `cabecera.css`: la cabecera, igual en todas las páginas.
- `assets/`: imágenes en WebP, videos, tipografías y librerías (GSAP).
- `assets/CV-Pilar-Marino.pdf`: el CV que descarga el botón de Sobre mí.

## Ver el sitio en tu compu
Abrí `index.html` en el navegador, o corré un servidor local en la carpeta:

    python3 -m http.server 8000

## Publicación
El sitio se publica en Netlify, conectado a este repositorio. Cada cambio en la rama `main` se publica solo. No hay comando de build ni carpeta de salida: se sirve la raíz del repositorio.

## Decisiones de diseño
- Estética inspirada en gsap.com, con formas de color con grano. Layout con ideas de portfolios de referencia, sin copiar su estética ni su contenido.
- Español rioplatense. Imágenes en WebP.
- Versionado de estilos y scripts con `?v=N` en los HTML. Al cambiar un CSS o JS, subir el número para evitar el caché.
