# Conceptos: qué es desplegar, desde cero

Si nunca has subido una página a internet, empieza aquí. No necesitas saber nada de servidores.

## 1. El problema: localhost

Cuando corres tu proyecto y abres `http://localhost:3000`, la página funciona. Pero si le mandas ese enlace a alguien más, no le abre.

![Por qué localhost no le abre a nadie más](../diagramas/01-localhost.svg)

`localhost` no es una dirección de internet. Es un nombre especial que significa **"esta misma computadora"**. Cuando tu amigo abre `localhost:3000`, su navegador busca un servidor en **su** máquina, y ahí no hay nada.

El `3000` es el **puerto**: una computadora puede tener muchos programas esperando conexiones, y el puerto dice a cuál de ellos va la visita.

## 2. Qué pasa cuando alguien visita una página

![El camino de una visita](../diagramas/02-camino-de-una-visita.svg)

1. El **navegador** recibe un nombre, por ejemplo `mipagina.com`.
2. El **DNS** funciona como una agenda: traduce ese nombre a una **dirección IP**, que es el número real de una computadora en internet.
3. El navegador se conecta a esa computadora, el **servidor**, que está encendida todo el día esperando visitas.
4. **Tu aplicación**, que corre dentro del servidor, recibe la petición y arma una respuesta.
5. La **respuesta** regresa al navegador, que la dibuja en pantalla.

## 3. Entonces, ¿qué es desplegar?

**Desplegar** (en inglés *deploy*) es poner tu proyecto en un servidor para que cualquiera pueda visitarlo. Para lograrlo siempre hacen falta las mismas seis cosas:

![Lo que necesita cualquier despliegue](../diagramas/03-que-necesita-un-despliegue.svg)

| # | Qué | Para qué sirve |
| --- | --- | --- |
| 1 | Una computadora siempre encendida | Tu laptop se apaga y cambia de red; un servidor no |
| 2 | Una dirección pública | Para que se pueda llegar a ella desde cualquier lugar |
| 3 | Un nombre (dominio) | Para no tener que recordar una IP como `203.0.113.10` |
| 4 | Un candado (HTTPS) | Cifra la conexión; sin él los navegadores marcan el sitio como no seguro |
| 5 | Tu código y sus dependencias | Lo mismo que instalas con `npm install`, pero en el servidor |
| 6 | Tu configuración | Puerto, claves y dirección de la base de datos, mediante variables de entorno |

Todas las plataformas de esta guía resuelven esas seis cosas. **La diferencia entre ellas es cuántas resuelven por ti y cuántas te tocan a ti.**

## 4. Tipos de proyecto: no todo se despliega igual

| Tipo | Qué es | Ejemplo | Qué necesita el servidor |
| --- | --- | --- | --- |
| **Estático** | Archivos que se entregan tal cual | HTML, CSS, imágenes, un React ya compilado | Solo guardar y entregar archivos |
| **Dinámico** | Un programa que responde a cada visita | Express, Laravel, NestJS | Mantener un proceso corriendo |
| **Con base de datos** | Lo anterior, más datos que se guardan | Una tienda, un sistema de citas | Además, un servidor de base de datos |

Un proyecto suele tener tres partes: **frontend** (lo que se ve), **backend** (la lógica y las reglas) y **base de datos** (lo que se guarda). Pueden vivir juntas en un mismo servicio o separadas en servicios distintos.

## 5. Las cuatro formas de desplegar que verás aquí

| Forma | Idea | En esta guía |
| --- | --- | --- |
| **Hosting tradicional** | Rentas un espacio dentro de un servidor ya configurado y subes tus archivos | [Hostinger](../01-hostinger/README.md) |
| **Despliegue por Git** | Conectas tu repositorio y cada `git push` publica solo | [Vercel](../02-vercel/README.md) |
| **Plataforma completa** | Igual que la anterior, pero también corre tu backend y tu base de datos | [Render](../03-render/README.md), [Railway](../04-railway/README.md) |
| **Servidor propio (VPS)** | Rentas una computadora completa y tú instalas todo | [VPS](../05-vps/README.md) |

### Hosting tradicional

![Hosting tradicional](../diagramas/04-hosting-tradicional.svg)

### Despliegue por Git

![Despliegue por Git](../diagramas/05-despliegue-por-git.svg)

### Servidor propio

![VPS](../diagramas/06-vps.svg)

## 6. Palabras que vas a necesitar

**Build (construir).** Paso que transforma tu código en lo que realmente se publica. Un proyecto de React, por ejemplo, se compila a archivos estáticos con `npm run build`. Una app sencilla de Express no necesita build.

**Variables de entorno.** Valores que cambian según dónde corre la app y que no deben ir escritos en el código: el puerto, la dirección de la base de datos, las claves. En tu computadora suelen vivir en un archivo `.env`; en producción se configuran en el panel de la plataforma. **El archivo `.env` nunca se sube al repositorio.**

**Entornos.** Copias separadas de tu app: *desarrollo* (tu computadora), *vista previa* (para probar un cambio) y *producción* (lo que ven los usuarios).

**Logs (registros).** El texto que tu app imprime con `console.log`. En producción no ves la terminal, así que los logs son tu forma de saber qué pasó.

**Dominio y DNS.** El dominio es el nombre que compras (`mipagina.com`). El DNS es la configuración que dice a qué servidor apunta ese nombre. Casi todas las plataformas te prestan un subdominio gratuito para empezar.

## 7. Lista antes de desplegar

Revisa esto en tu proyecto antes de subirlo a cualquier plataforma.

- [ ] La app lee el puerto de `process.env.PORT`.
- [ ] La app escucha en `0.0.0.0`, no en `localhost`.
- [ ] `package.json` tiene el comando `start`.
- [ ] `package.json` declara la versión de Node en `engines`.
- [ ] `node_modules/` y `.env` están en `.gitignore`.
- [ ] No hay contraseñas ni claves escritas en el código.
- [ ] Existe un `.env.example` con el nombre de cada variable.
- [ ] El proyecto arranca desde cero con `npm install` y `npm start`.
- [ ] El `package-lock.json` está en el repositorio.

## 8. Los errores más comunes del primer despliegue

| Lo que ves | Causa habitual | Cómo se arregla |
| --- | --- | --- |
| La app "arranca" pero la página nunca carga | Puerto fijo, o escucha en `localhost` | Usa `process.env.PORT` y `0.0.0.0` |
| Falla al instalar o construir | Falta una dependencia, o está en `devDependencies` | Muévela a `dependencies` |
| Funciona en local y falla arriba | Falta una variable de entorno en el panel | Agrégala y vuelve a desplegar |
| `Cannot find module` | Mayúsculas distintas en el nombre del archivo | Linux distingue `Usuario.js` de `usuario.js` |
| Los archivos subidos desaparecen | El disco de la plataforma se reinicia en cada despliegue | Guarda archivos en un servicio de almacenamiento o en la base de datos |
| La primera visita tarda mucho | El plan apaga la app cuando no hay tráfico | Es normal en planes de entrada; revisa las opciones del plan |
| Usa una versión vieja de Node | No declaraste `engines` | Decláralo en `package.json` |

Siguiente paso: corre la [app de ejemplo](../app-ejemplo/README.md) y elige una plataforma.
