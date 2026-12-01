# Pendientes del portafolio

## Contenido
- [ ] **Proyectos e imágenes**: completar los que faltan.
- [ ] **Casos de estudio** (páginas en `casos/`, bloque "Casos destacados" arriba de Proyectos):
  - [ ] `casos/manual-de-marca.html` (PTJ y PPE): imágenes ya puestas. Falta revisar los textos marcados `REVISAR` y agregar un dato de resultado si lo hay.
  - [ ] `casos/app-transportistas.html` (Falabella.com): lo mismo. Revisar qué se puede mostrar (confidencialidad) y, si hace falta, difuminar los datos internos en las capturas.
  - [ ] Guardar las imágenes en `img/casos/` en formato .webp.
  - [ ] Opcional: un tercer caso (por ejemplo, el sitio de JEMO o el Shopify y sistema de cotizaciones de PTJ).
- [ ] **Testimonios**: pedir 1 o 2 frases cortas a jefaturas o clientes (por ejemplo, a Carolina Riquelme) y agregarlas al sitio.
- [ ] **Referencias**: averiguar el nombre del subgerente de Torre de Control de Falabella. Después, en `index.html` (sección "Referencias"), reemplazar "Nombre pendiente" y quitar el atributo `hidden` de esa tarjeta.
- [ ] **Herramientas**: completar la info que falta en algunas tarjetas (nivel o años). Decidir si Pixabay y Pinterest siguen en la lista o se quitan.

## Archivos
- [ ] **CV**: actualizarlo, guardarlo como `docs/CV-Franco-Caro-Lobos.pdf` y, en `index.html`, cambiar el `<button class="btn btn-cv">` por un enlace `<a class="btn btn-cv" href="docs/CV-Franco-Caro-Lobos.pdf" download>` (el comentario `PENDIENTE` marca el lugar). Agregar `docs` al paso "Preparar los archivos del sitio" de `.github/workflows/pages.yml`.
- [ ] **Favicon**: exportar el logo personal (SVG, o PNG de 32×32 y 180×180) y agregar en `<head>`:
  `<link rel="icon" href="img/favicon.svg" type="image/svg+xml">` y `<link rel="apple-touch-icon" href="img/apple-touch-icon.png">`.

## Hecho
- Imágenes de JEMO (solo material público): manuales, brochures, portafolio LATAM, fichas, pendones, letrero FRIL y webinars, en `img/proyectos/`. Quedan fuera a propósito los planos internos, la credencial y las tarjetas con datos personales.
- Tarjeta para compartir el enlace (Open Graph): `img/og-portafolio.jpg`, 1200×630. Si cambias la foto o el texto, vuelve a exportarla con ese mismo nombre. Para ver cómo queda en LinkedIn: https://www.linkedin.com/post-inspector/
