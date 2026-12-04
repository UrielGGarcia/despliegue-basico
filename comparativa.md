# Comparativa

No hay una opción "mejor". Hay una que encaja con tu proyecto y con lo que quieres aprender.

## De un vistazo

| | Hostinger | Vercel | Render | Railway | VPS |
| --- | --- | --- | --- | --- | --- |
| **Tipo** | Hosting tradicional | Despliegue por Git | Plataforma completa | Plataforma completa | Servidor propio |
| **Ideal para** | Sitios sencillos, WordPress, PHP | Frontend: React, Next, Vue | Backend + base de datos | Backend + base de datos | Control total |
| **Cómo subes el código** | Panel, ZIP o Git | `git push` | `git push` | `git push` | Tú, por SSH |
| **Publica solo en cada cambio** | Con Git conectado | Sí | Sí | Sí | No, lo programas tú |
| **Corre un backend de Node** | Sí, como Web App | Sí, como función | Sí, como servicio | Sí, como servicio | Sí |
| **Base de datos incluida** | MySQL en el hosting | Se conecta una externa | Sí | Sí | La instalas tú |
| **HTTPS** | Incluido | Incluido | Incluido | Incluido | Lo configuras tú |
| **Curva de aprendizaje** | Baja | Baja | Baja a media | Baja a media | Alta |
| **Quién cuida el servidor** | Ellos | Ellos | Ellos | Ellos | Tú |

La tabla no incluye precios ni límites de los planes porque cambian seguido. Consulta la página de precios de cada servicio antes de decidir.

## ¿Quién se encarga de qué?

![Quién se encarga de qué](diagramas/08-quien-se-encarga.svg)

Sin importar la plataforma, **la seguridad de tu código siempre es tuya**: validar lo que entra, proteger las contraseñas y no subir secretos al repositorio.

## Cuándo sí y cuándo no

**Hostinger.** Sí: un sitio informativo, un WordPress, un proyecto en PHP, o una app de Node si quieres todo en el mismo proveedor. No tanto: si necesitas ajustar el servidor a fondo; para eso el mismo proveedor ofrece VPS.

**Vercel.** Sí: frontend moderno que se publica con cada cambio y con vistas previas por rama. No tanto: procesos que deben quedarse corriendo todo el tiempo, o apps que guardan archivos en disco, porque tu backend corre como una función y no como un proceso permanente.

**Render y Railway.** Sí: una API con base de datos que quieres publicar sin administrar un servidor. Se parecen mucho entre sí; prueba las dos con la app de ejemplo y quédate con el panel que te resulte más claro. No tanto: si necesitas instalar software a nivel de sistema operativo.

**VPS.** Sí: quieres aprender cómo funciona todo por dentro o tu proyecto necesita algo que las plataformas no permiten. No tanto: es tu primer despliegue y solo quieres ver tu página en línea, porque la seguridad y el mantenimiento quedan completamente a tu cargo.

## Se pueden combinar

Es común separar las partes: el frontend en Vercel y el backend con su base de datos en Render o Railway. En ese caso el frontend llama al backend por su URL pública, y el backend debe permitir ese origen con CORS.
