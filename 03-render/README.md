# Render: backend y base de datos en un lugar

**En una frase:** igual que el despliegue por Git, pero tu backend corre como un servicio permanente y puedes crear la base de datos en la misma plataforma.

![Despliegue por Git](../diagramas/05-despliegue-por-git.svg)

## Cuándo conviene

- Una API de Express, NestJS, Django o similar.
- Un proyecto que necesita base de datos y no quieres administrar un servidor.
- Un backend que debe quedarse encendido esperando peticiones.

En Render, un backend se publica como un **Web Service**: un proceso que arranca con tu comando de inicio y recibe tráfico en una dirección pública.

## Desplegar desde GitHub

1. Sube tu proyecto a un repositorio de GitHub.
2. Crea una cuenta en Render e inicia sesión.
3. En el panel, elige **New** y después **Web Service**, y conecta tu repositorio.
4. Completa los valores:

   | Campo | Valor para la app de ejemplo |
   | --- | --- |
   | **Language** | `Node` |
   | **Root Directory** | `app-ejemplo` |
   | **Build Command** | `npm install` |
   | **Start Command** | `npm start` |

5. Agrega tus variables de entorno (por ejemplo `MENSAJE`).
6. Elige **Create Web Service**.

Render descarga el código, ejecuta el comando de build y después el de inicio. Cuando termina, el servicio queda disponible en una dirección `onrender.com` con HTTPS.

Según su documentación, **cada `git push` a la rama conectada dispara un nuevo despliegue, y si el build falla, la versión anterior sigue funcionando**.

## El puerto

Render recomienda que tu servidor escuche en el puerto que indica la variable `PORT`. La app de ejemplo ya lo hace y además escucha en `0.0.0.0`:

```js
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => { ... });
```

Si tu app escucha solo en `localhost`, arranca sin errores pero Render no logra conectarse a ella y el despliegue no termina de quedar en línea.

## Agregar una base de datos

1. En el panel, elige **New** y después **Postgres**.
2. Ponle nombre y créala en la misma región que tu servicio.
3. Copia su dirección de conexión interna.
4. En tu Web Service, abre **Environment** y agrega una variable `DATABASE_URL` con esa dirección.
5. En tu código, lee `process.env.DATABASE_URL`.

Usa la dirección **interna** para conectar tu servicio con la base de datos, y la externa solo para entrar desde tu computadora.

## Describir todo en un archivo (opcional)

Render permite definir la infraestructura en un archivo `render.yaml` en la raíz del repositorio. Es útil cuando el proyecto crece, porque la configuración queda versionada junto al código.

```yaml
services:
  - type: web
    name: app-ejemplo
    runtime: node
    rootDir: app-ejemplo
    buildCommand: npm install
    startCommand: npm start
    healthCheckPath: /salud
    envVars:
      - key: MENSAJE
        value: Hola desde Render
```

Este archivo es un ejemplo de referencia. Antes de usarlo, compara los campos con la especificación oficial de Blueprints, porque puede cambiar.

## Lo que debes saber

- **Instancias gratuitas.** Los servicios del plan gratuito se suspenden tras un periodo sin tráfico, y la siguiente visita tarda en responder mientras vuelven a arrancar. Revisa en su documentación los límites vigentes.
- **El disco se reinicia.** Lo que tu app escriba en disco se pierde en el siguiente despliegue. Guarda los datos en la base de datos.
- **Registros.** En la pestaña **Logs** del servicio ves lo que imprime tu app en tiempo real.
- **Ruta de salud.** Si configuras una, Render la consulta para saber si la app está viva. La app de ejemplo expone `/salud`.

## Dominio propio

En **Settings → Custom Domains** agregas tu dominio y Render te indica el registro DNS que debes crear. El certificado HTTPS se emite solo.

## Problemas comunes

| Síntoma | Qué revisar |
| --- | --- |
| El despliegue nunca termina | La app no escucha en `PORT` o escucha en `localhost` |
| `npm start` no existe | Falta el comando `start` en `package.json` |
| No encuentra `package.json` | El **Root Directory** no apunta a la carpeta de la app |
| Falla la conexión a la base de datos | Usaste la dirección externa, o la variable no está definida |
| La primera visita tarda mucho | El servicio estaba suspendido por inactividad |

## Documentación oficial

- [Desplegar una app de Node y Express](https://render.com/docs/deploy-node-express-app)
- [Web Services](https://render.com/docs/web-services)
- [Tu primer despliegue](https://render.com/docs/your-first-deploy)
