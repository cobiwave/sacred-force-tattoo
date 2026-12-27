# Sacred Force Tattoo

Sitio de Sacred Force Tattoo hecho con Next.js App Router, React y GSAP. La estructura de componentes, grilla y movimiento toma como referencia [cobiwave/jacobo-martinez](https://github.com/cobiwave/jacobo-martinez).

El video del hero, el título de la intro, los artistas y la imagen o el video de ambiente se administran con [Payload CMS](https://payloadcms.com), que guarda los datos en Neon (Postgres) y los archivos en Vercel Blob.

## Desarrollo

Necesitás Node 26.15.1 (la versión está en `.nvmrc`) y pnpm.

1. Creá un archivo `.env.local` con las variables de la sección siguiente.
2. Instalá y arrancá:

   ```bash
   nvm use
   pnpm install
   pnpm dev
   ```

3. Abrí `http://localhost:3000`. El panel está en `http://localhost:3000/admin`.

## Variables de entorno

| Variable                | Para qué sirve                            |
| ----------------------- | ----------------------------------------- |
| `DATABASE_URL`          | Conexión a Neon; en local, la rama `dev`  |
| `PAYLOAD_SECRET`        | Firma las sesiones de `/admin`            |
| `BLOB_READ_WRITE_TOKEN` | Acceso al Blob con los videos y las fotos |

En local, `BLOB_READ_WRITE_TOKEN` puede quedar vacío: los archivos se guardan en `media/`. No uses en local los valores de producción: lo que cambies probando cambiaría también el sitio publicado.

## Editar el contenido

En `/admin`, sin tocar código. Los cambios aparecen al recargar la home una o dos veces.

- **Inicio → Hero:** el video de fondo y su imagen de portada.
- **Inicio → Intro:** el título. Lo que va entre `*asteriscos*` se ve en gris.
- **Inicio → Ambiente:** una imagen o un video.
- **Artistas:** nombre, rol, foto e Instagram. Arrastrá las filas para cambiar el orden.

Los videos van en `.mp4` (H.264), sin sonido y lo más livianos posible.

## Comandos

| Comando                                | Qué hace                                         |
| -------------------------------------- | ------------------------------------------------ |
| `pnpm dev`                             | Arranca el sitio en local                        |
| `pnpm build`                           | Crea la versión de producción                    |
| `pnpm lint`                            | Revisa el código                                 |
| `pnpm payload generate:types`          | Actualiza los tipos al cambiar un campo          |
| `pnpm payload migrate:create <nombre>` | Crea la migración de un cambio en los campos     |
| `pnpm seed`                            | Carga el contenido original en una base vacía    |

## Publicar

El comando de build en Vercel es `pnpm run ci`: aplica las migraciones pendientes y después compila. Si cambiás los campos, incluí su migración en el mismo PR.

La primera vez, cargá el contenido original en Preview y en Production con los valores de cada entorno. `NODE_ENV=production` es obligatorio: sin eso, Payload modifica el esquema por fuera de las migraciones.

```bash
export NODE_ENV=production DATABASE_URL="…" BLOB_READ_WRITE_TOKEN="…"
pnpm payload migrate && pnpm seed
```

Hacelo en una terminal aparte y cerrala al terminar. Después volvé a desplegar para que la home tome el contenido.

## Estructura

- `app/_components/`: portada, navegación, grilla de desarrollo, galerías y cursor.
- `app/_lib/motion.ts`: tokens, `useMotion`, `splitWords`, `revealTimeline` y utilidades GSAP.
- `app/(frontend)/`: rutas del sitio. `app/(payload)/`: panel y API de Payload (generado).
- `collections/`, `globals/`, `migrations/`: esquema de Payload.
- `app/(frontend)/trabajos/[category]/`: páginas `/trabajos/small`, `/trabajos/medium` y `/trabajos/large`.
- `app/globals.css`: tokens y grilla compartida de 4 columnas mobile, 8 tablet y 12 desktop.
- `public/assets/`: assets servidos desde la raíz del sitio.

En desarrollo, presioná `G` para mostrar u ocultar el overlay de la grilla. La animación de entrada se desactiva con `prefers-reduced-motion`.

## Fotos de trabajos

Las galerías siguen en el código: `public/assets/works/{small,medium,large}/`. Los archivos de `team/`, `video/` y `atmosphere/` solo los usa `pnpm seed`.
