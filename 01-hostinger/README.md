# Hostinger: hosting tradicional

**En una frase:** rentas un espacio dentro de un servidor que ya está configurado, subes tu proyecto y queda publicado en tu dominio.

![Hosting tradicional](../diagramas/04-hosting-tradicional.svg)

## Cuándo conviene

- Un sitio informativo, un portafolio o una página de aterrizaje.
- Un WordPress o un proyecto en PHP.
- Una app de Node, si quieres tener sitio, dominio y correo con el mismo proveedor.

En un hosting compartido tu sitio vive en el mismo servidor que los de otros clientes. El proveedor administra el sistema operativo, la seguridad del servidor y el certificado HTTPS.

Hay dos caminos, según lo que vayas a subir.

## Camino A · Sitio estático o PHP

Sirve para HTML, CSS y JavaScript, para PHP y para un frontend ya compilado (la carpeta `dist` o `build` de React, por ejemplo).

1. Contrata un plan de hosting y asocia tu dominio. Si aún no tienes uno, el panel te ofrece un dominio temporal para probar.
2. Entra al panel (hPanel) y abre **Sitios web**. En tu sitio, abre el **Administrador de archivos**.
3. Entra a la carpeta **`public_html`**. Todo lo que pongas ahí es lo que se ve en tu dominio.
4. Sube tus archivos. La página principal debe llamarse **`index.html`** (o `index.php`) y estar directamente dentro de `public_html`, no en una subcarpeta.
5. Abre tu dominio en el navegador.

Para probarlo con este repositorio, sube el archivo `app-ejemplo/public/index.html`. La página cargará, pero el recuadro de datos mostrará un error, porque en este camino no hay un servidor de Node respondiendo `/api/estado`. Es la forma más clara de ver la diferencia entre un sitio estático y uno dinámico.

**Si usas un frontend compilado:** corre `npm run build` en tu computadora y sube el **contenido** de la carpeta generada, no el código fuente.

## Camino B · App de Node (Web App)

Hostinger también corre aplicaciones de Node.js de forma administrada. Según su documentación, detecta el framework a partir de `package.json`, instala las dependencias, ejecuta el build si existe y sirve la app en tu dominio.

Datos de su documentación al momento de escribir esta guía:

- **Versiones de Node disponibles:** 18, 20, 22 y 24. Recomiendan una versión LTS para producción.
- **Frameworks de backend compatibles:** Express, Fastify, Hono, NestJS y Nitro, entre otros.
- **Fuentes:** repositorio de GitHub o GitLab, una plantilla, o un archivo comprimido (`.zip`, `.tar.gz`, `.tgz`, `.tar`).
- **Disponibilidad:** depende del plan. Confirma en el artículo oficial que tu plan incluye Web Apps antes de contratar.

### Desde GitHub

1. En **Sitios web**, elige **Crear sitio** y después **Web App**.
2. Elige el dominio y continúa.
3. Selecciona **Importar tu repositorio de Git**.
4. Elige **Conectar con GitHub** y autoriza el acceso.
5. Selecciona tu repositorio y continúa.
6. Revisa la configuración de build:
   - **Directorio raíz:** si tu app está en una subcarpeta, indícala. Para este repositorio es `app-ejemplo`.
   - **Versión de Node:** elige una LTS.
   - **Archivo de entrada:** `index.js`.
7. Agrega tus variables de entorno en la sección **Variables de entorno** (por ejemplo `MENSAJE`).
8. Elige **Desplegar**.

Con el repositorio conectado, cada `git push` vuelve a desplegar la app.

### Desde un archivo ZIP

1. Comprime la carpeta `app-ejemplo` **sin** `node_modules`.
2. Repite los pasos 1 y 2 anteriores y selecciona **Subir tus archivos**.
3. Arrastra el archivo, continúa y despliega.

Este camino no publica solo: para actualizar tienes que subir un ZIP nuevo.

### Lo que debes saber

- **La app se detiene cuando no hay visitas.** Su documentación indica que, tras un periodo sin tráfico, el proceso se detiene para liberar recursos y la siguiente visita lo vuelve a arrancar. Por eso la primera carga después de un rato puede tardar más.
- **Si la app falla, se reinicia sola,** y puedes regresar a un despliegue anterior desde el panel.
- **Variables de entorno:** las del servidor se aplican tras reiniciar la app. Las que usa el navegador (como las que empiezan con `VITE_` o `NEXT_PUBLIC_`) requieren volver a desplegar, porque quedan escritas en el build.
- **Node 26:** la app de ejemplo declara `"node": ">=20"`, así que corre en cualquiera de las versiones que ofrece el panel.

## Dominio y HTTPS

Si compraste el dominio con el mismo proveedor, queda conectado. Si lo compraste en otro lado, cambia los servidores de nombres (*nameservers*) o los registros DNS por los que te indica el panel. El certificado HTTPS se instala desde el mismo panel; los cambios de DNS pueden tardar algunas horas en propagarse.

## Problemas comunes

| Síntoma | Qué revisar |
| --- | --- |
| Aparece la página por defecto del proveedor | Tu `index.html` no está directamente en `public_html` |
| Error 403 o lista de archivos | Falta el archivo `index.html` o `index.php` |
| El build de la Web App falla | Abre los registros de build en el panel; casi siempre falta una dependencia o el directorio raíz está mal |
| La Web App responde error | Revisa que el archivo de entrada sea el correcto y que la app lea `process.env.PORT` |
| Los cambios no se ven | Caché del navegador: prueba en una ventana privada |

## Documentación oficial

- [Cómo agregar una Web App de Node.js](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
- [Resumen del hosting de Node.js](https://docs.hostinger.com/node.js/overview)
- [Centro de ayuda de Hostinger](https://www.hostinger.com/support/)
