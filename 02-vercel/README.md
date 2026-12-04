# Vercel: se publica solo

**En una frase:** conectas tu repositorio de GitHub y, cada vez que subes un cambio, tu sitio se construye y se publica sin que toques un servidor.

![Despliegue por Git](../diagramas/05-despliegue-por-git.svg)

## Cuándo conviene

- Frontend moderno: React, Next.js, Vue, Svelte, Astro.
- Proyectos en los que quieres una **vista previa** de cada rama antes de publicar.
- APIs ligeras que responden a una petición y terminan.

## Cómo trata Vercel a una app de Express

Esto es lo que más confunde al principio, así que conviene entenderlo antes de desplegar.

En tu computadora, Express es un proceso que se queda corriendo. En Vercel, según su documentación, tu app de Express se convierte en **una sola función** que se ejecuta cuando llega una petición y escala sola según el tráfico. No hay un proceso permanente que tú administres.

De ahí salen tres reglas:

1. **Dónde debe estar tu archivo.** Vercel busca un archivo que importe `express` en una de estas ubicaciones: `app`, `index` o `server` (con extensión `.js`, `.mjs`, `.cjs` o `.ts`), en la raíz o dentro de `src/`.
2. **Qué debe hacer ese archivo.** Exportar la app (`export default app`) o arrancarla con `app.listen`. La app de ejemplo hace las dos cosas, así que funciona sin cambios.
3. **Los archivos estáticos van en `public/`.** Vercel los entrega desde su CDN. Su documentación advierte que **`express.static()` se ignora** en Vercel. Como la app de ejemplo ya usa una carpeta llamada `public`, la página se sirve igual.

## Desplegar desde GitHub

1. Sube tu proyecto a un repositorio de GitHub.
2. Crea una cuenta en Vercel e inicia sesión con GitHub.
3. Entra a [vercel.com/new](https://vercel.com/new) e importa tu repositorio.
4. En la configuración del proyecto:
   - **Root Directory:** si tu app está en una subcarpeta, indícala. Para este repositorio es `app-ejemplo`.
   - **Framework Preset:** Vercel detecta Express por su cuenta.
   - **Environment Variables:** agrega las que necesite tu app (por ejemplo `MENSAJE`).
5. Elige **Deploy**.

Al terminar tendrás una dirección del tipo `tu-proyecto.vercel.app` con HTTPS.

Desde ese momento:

- Un `git push` a la rama principal publica en **producción**.
- Un `git push` a cualquier otra rama, o un *pull request*, crea una **vista previa** con su propia dirección, sin tocar producción.

## Desplegar desde la terminal

```bash
npm i -g vercel        # instala la herramienta
cd app-ejemplo
vercel                 # la primera vez enlaza el proyecto y despliega
vercel --prod          # publica en producción
```

Para probar en tu computadora con el mismo comportamiento que en Vercel:

```bash
vercel dev
```

## Variables de entorno

Se administran en **Settings → Environment Variables** del proyecto. Puedes definir valores distintos para producción, vista previa y desarrollo. Después de cambiar una variable hay que volver a desplegar para que se aplique.

## Límites que debes conocer

- **`express.static()` no sirve archivos.** Usa la carpeta `public/`.
- **Tamaño.** Toda la app se empaqueta como una función con un límite de tamaño; la documentación indica 250 MB como estándar.
- **Errores.** Express atrapa los errores y responde con su propia página 500. Maneja bien los errores para que una falla no deje la función en mal estado.
- **Nada de guardar archivos en disco.** Cada ejecución puede correr en un lugar distinto. Lo que se deba conservar va en una base de datos o en un servicio de almacenamiento.
- **La base de datos se conecta aparte.** Tu proyecto se enlaza a una base de datos externa mediante variables de entorno.

Si tu backend necesita un proceso siempre encendido, conexiones permanentes o tareas largas, revisa [Render](../03-render/README.md), [Railway](../04-railway/README.md) o un [VPS](../05-vps/README.md).

## Dominio propio

En **Settings → Domains** agregas tu dominio y Vercel te indica qué registro DNS crear con tu proveedor. El certificado HTTPS se emite solo.

## Problemas comunes

| Síntoma | Qué revisar |
| --- | --- |
| 404 al abrir la dirección | El **Root Directory** no apunta a la carpeta de la app |
| La API responde pero la página no | Los archivos estáticos no están en `public/` |
| Falla el build | Abre el registro del despliegue: casi siempre falta una dependencia en `dependencies` |
| Una variable llega como `undefined` | No está definida para ese entorno, o falta volver a desplegar |
| Funciona en local y no en Vercel | Algo depende de un proceso permanente o de escribir en disco |

## Documentación oficial

- [Express en Vercel](https://vercel.com/docs/frameworks/backend/express)
- [Cómo publicar una app de Express en Vercel](https://vercel.com/kb/guide/ship-a-express-app-on-vercel)
- [Documentación de Vercel](https://vercel.com/docs)
