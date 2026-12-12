# FINGO — Landing page

Landing page de la app FINGO, construida con Next.js 16 (App Router), React 19 y CSS Modules. Usa la identidad visual y los capturas de la app que viven en `DOCS/visuales` y `fingo_mobile/assets`.

## Contenido

- Hero con el eslogan, capturas de la app y accesos a la descarga.
- Secciones de funciones, pantallas, cómo funciona, descarga, proyecto y preguntas frecuentes.
- Tema oscuro por defecto y alternancia a claro con persistencia en `localStorage` (`fingo-theme`).
- Enlace de descarga del APK en `public/downloads/fingo.apk`.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Producción

```bash
npm run build
npm start
```

Si vas a desplegar el sitio, define `NEXT_PUBLIC_SITE_URL` con la URL pública para que las imágenes de Open Graph se resuelvan correctamente:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com npm run build
```

## Actualizar el APK

El enlace apunta a `public/downloads/fingo.apk`. Para publicar una nueva compilación, reemplaza ese archivo por el APK generado en el proyecto móvil:

```powershell
Copy-Item ..\fingo_mobile\build\app\outputs\flutter-apk\app-release.apk .\public\downloads\fingo.apk
```

El tamaño y la versión que se muestran en la página están escritos en `src/app/page.tsx`. Actualízalos si cambia el APK.

> El APK pesa cerca de 51 MB. Si el repositorio se publica en un remoto, considera Git LFS o alojar el archivo fuera del repositorio.

## Estructura

```text
src/
  app/
    layout.tsx        Metadatos, fuente Poppins y tema inicial
    page.tsx          Contenido de la landing
    page.module.css   Estilos de la landing
    globals.css       Tokens de color, modo claro/oscuro y base
  components/
    icons.tsx         Iconos SVG
    theme-toggle.tsx  Alternancia de tema persistente
public/
  brand/              Símbolo e ícono de FINGO
  screens/            Capturas de la app
  downloads/          APK descargable
```

## Créditos visuales

Los logos, capturas y guías de color provienen de `DOCS/visuales`, `DOCS/diseno_movil` y `fingo_mobile/assets`. La paleta y la tipografía siguen `DOCS/diseno_movil/guia_visual.md`.
