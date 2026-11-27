# WorldWeb

Portafolio de servicios de **WorldWeb**: automatización de procesos y sistemas a la medida.

Sitio estático (HTML + CSS + JS), sin dependencias ni compilación. Listo para GitHub Pages.

## Estructura

```
index.html        Página principal
css/styles.css    Estilos
js/main.js        Interacciones + CONFIG de contacto
assets/           Logo / favicon
```

## Personalizar

1. Abre `js/main.js` y cambia `CONFIG` (correo y número de WhatsApp con indicativo, ej. `573001234567`).
2. Cuando tengas el número de WhatsApp, ponlo en `CONFIG.whatsapp`; mientras esté vacío, el sitio usa solo el correo.
3. Ajusta textos, servicios o tecnologías según lo que ofrezcas.

## Publicar en GitHub Pages

```bash
git init
git add .
git commit -m "Sitio WorldWeb"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/worldweb.git
git push -u origin main
```

Luego en GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
El sitio quedará en `https://TU_USUARIO.github.io/worldweb/`.

> Si nombras el repositorio `TU_USUARIO.github.io`, el sitio queda en la raíz: `https://TU_USUARIO.github.io/`.
