# Pendientes del portafolio

## Contenido
- [ ] **Proyectos e imágenes**: completar los que faltan. Los proyectos sin imágenes llevan la etiqueta "En construcción" (`<span class="wip-badge">En construcción</span>`); bórrala del proyecto cuando le pongas imágenes. Hoy la tienen: GeekNexus, retratos del equipo, video institucional, fotografía y video en terreno, avatares, los tres de correos, firma de correo y gráficas para eventos.
- [ ] **Casos de estudio** (páginas en `casos/`, bloque "Casos destacados" arriba de Proyectos):
  - [ ] `casos/manual-de-marca.html` (PTJ y PPE): imágenes ya puestas. Falta revisar los textos marcados `REVISAR` y agregar un dato de resultado si lo hay.
  - [ ] `casos/app-transportistas.html` (Falabella.com): lo mismo. La tarjeta ya tiene capturas de Academia (el correo interno de los protocolos va difuminado). Revisar qué se puede mostrar (confidencialidad) y, si hace falta, difuminar los datos internos en las capturas.
  - [ ] Guardar las imágenes en `img/casos/` en formato .webp.
  - [ ] Opcional: un tercer caso (por ejemplo, el sitio de JEMO o el Shopify y sistema de cotizaciones de PTJ).
- [ ] **Gumroad**: cuando la tienda tenga dirección pública, pon el enlace en la tarjeta "Secciones para tiendas Shopify" (en `index.html` hay un comentario que dice dónde) y borra la línea "Pronto a la venta en Gumroad".
- [ ] **Automatización con Claude**: sumar capturas del asistente, de la app de finanzas y de las secciones de Shopify, y quitarles la etiqueta "En construcción".
- [ ] **Testimonios**: pedir 1 o 2 frases cortas a jefaturas o clientes (por ejemplo, a Carolina Riquelme) y agregarlas al sitio.
- [ ] **Herramientas**: completar la info que falta en algunas tarjetas (nivel o años). Decidir si Pixabay y Pinterest siguen en la lista o se quitan.

## Archivos
- [ ] **Favicon**: exportar el logo personal (SVG, o PNG de 32×32 y 180×180) y agregar en `<head>`:
  `<link rel="icon" href="img/favicon.svg" type="image/svg+xml">` y `<link rel="apple-touch-icon" href="img/apple-touch-icon.png">`.

## Hecho
- Versión en inglés en `en/index.html` (botón EN/ES arriba, junto a los íconos de contacto). Se genera desde `index.html`: después de cambiar el sitio en español, corre `python3 tools/build_en.py index.html en/index.html`. Si dice que quedaron textos sin traducir, agrégalos en `tools/en_dict.py`. El CV en inglés es `docs/CV-Franco-Caro-Lobos-EN.pdf` (`python3 cv/cv_ats.py en`).
- CV simple para portales de empleo (filtros automáticos o ATS) en `docs/CV-Franco-Caro-Lobos-ATS.pdf`: una columna, sin foto ni iconos, títulos estándar y palabras clave (UX/UI, Figma, design system). Para cambiarlo, edita `cv/cv_ats.py` y corre `python3 cv/cv_ats.py`. Si cambias `cv/cv.html`, cambia también este.
- Referencias del sitio iguales a las del CV: Carolina Riquelme (PTJ), Slawnik Mundo, Gustavo Chinchón y Patricio González (Falabella.com).
- CV actualizado en `docs/CV-Franco-Caro-Lobos.pdf`, conectado al botón "Descargar CV". Para cambiarlo, edita `cv/cv.html` y regenera el PDF con `node cv/exportar.js`.
- Imágenes de JEMO (solo material público): manuales, brochures, portafolio LATAM, fichas, pendones, letrero FRIL y webinars, en `img/proyectos/`. Quedan fuera a propósito los planos internos, la credencial y las tarjetas con datos personales.
- Tarjeta para compartir el enlace (Open Graph): `img/og-portafolio.jpg`, 1200×630. Si cambias la foto o el texto, vuelve a exportarla con ese mismo nombre. Para ver cómo queda en LinkedIn: https://www.linkedin.com/post-inspector/
- Personajes y arte de fursonas del Figma antiguo ("Portafolio gaming"): no se subieron; son personales. Agrégalos solo si quieres mostrarlos.
