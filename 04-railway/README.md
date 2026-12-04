# Railway: backend y base de datos en un lugar

**En una frase:** creas un proyecto, conectas tu repositorio, y Railway construye y corre tu app; la base de datos se agrega al mismo proyecto con un par de clics.

![Despliegue por Git](../diagramas/05-despliegue-por-git.svg)

## Cuándo conviene

- Una API con base de datos que quieres publicar rápido.
- Proyectos con varias piezas (app, base de datos, tareas) que quieres ver juntas.
- Cuando prefieres pagar según lo que usas.

En Railway todo vive dentro de un **proyecto**. Cada pieza es un **servicio**: tu app es uno y tu base de datos es otro, y se ven como cajas conectadas en un lienzo.

## Desplegar desde GitHub

1. Sube tu proyecto a un repositorio de GitHub.
2. Crea una cuenta en Railway y crea un proyecto nuevo.
3. Elige **Deploy from GitHub repo** y selecciona tu repositorio. Si te lo pide, enlaza tu cuenta de GitHub.
4. Si tu app está en una subcarpeta, abre el servicio, entra a **Settings** e indica el **Root Directory**. Para este repositorio es `app-ejemplo`.
5. Agrega tus variables en la pestaña **Variables** del servicio (por ejemplo `MENSAJE`).
6. Elige **Deploy** y abre **View logs** para confirmar que el servidor arrancó.

Railway detecta que es una app de Node, instala las dependencias y la arranca con `npm start`.

## Hacerla pública

Un servicio nuevo no tiene dirección pública hasta que la pides:

1. Abre tu servicio y entra a **Settings**.
2. En **Networking**, elige **Generate Domain**.

Railway te da una dirección con HTTPS. Ahí mismo puedes agregar un dominio propio.

## El puerto

Railway define una variable `PORT`. Su documentación es clara: **la app debe escuchar en ese puerto o el despliegue no responderá a las peticiones**. La app de ejemplo ya lo hace:

```js
const PORT = process.env.PORT || 3000;
```

## Agregar una base de datos

1. En el lienzo del proyecto, elige **Create**, después **Database** y **Add PostgreSQL**.
2. Abre tu servicio de la app y entra a **Variables**.
3. Agrega `DATABASE_URL` con este valor:

   ```
   ${{Postgres.DATABASE_URL}}
   ```

Ese valor es una **referencia**: Railway lo reemplaza por la dirección real de la base de datos. Si la base de datos cambia, tu app recibe el valor nuevo sin que copies nada a mano.

## Desplegar desde la terminal

Instala la herramienta de línea de comandos de Railway siguiendo su documentación e inicia sesión. Después:

```bash
cd app-ejemplo
railway init      # crea el proyecto
railway up        # sube y despliega la app
railway domain    # genera la dirección pública
```

## Lo que debes saber

- **Cobro por uso.** Railway cobra según los recursos que consume tu proyecto. Revisa su página de precios para conocer el plan de entrada y el crédito de prueba vigentes antes de dejar un servicio encendido.
- **El disco se reinicia en cada despliegue.** Guarda los datos en la base de datos o en un volumen.
- **Cada `git push` vuelve a desplegar** la rama conectada.
- **Registros.** Cada despliegue tiene sus logs de build y de ejecución en el panel.

## Problemas comunes

| Síntoma | Qué revisar |
| --- | --- |
| La app está "activa" pero no abre | Falta generar el dominio, o la app no escucha en `PORT` |
| No encuentra `package.json` | Falta indicar el **Root Directory** |
| `DATABASE_URL` llega vacía | La referencia está mal escrita o el servicio de base de datos tiene otro nombre |
| Falla el build | Abre los logs de build: suele faltar una dependencia |
| Consumo inesperado | Hay servicios encendidos que ya no usas; elimínalos |

## Documentación oficial

- [Desplegar una app de Express](https://docs.railway.com/guides/express)
- [Inicio rápido](https://docs.railway.com/quick-start)
- [Documentación de Railway](https://docs.railway.com/)
