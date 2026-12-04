# Despliegue básico

Guía práctica para pasar de **"funciona en mi computadora"** a **"cualquiera puede abrirla en internet"**. Acompaña al video *Despliegue básico 01 · Hosting*.

Aquí encuentras los conceptos desde cero, una app de ejemplo lista para subir y el paso a paso para desplegarla en cinco opciones: **Hostinger, Vercel, Render, Railway y un VPS**.

> **Contenido educativo, sin patrocinio.** Ninguna de las empresas o herramientas mencionadas patrocina, paga ni revisa este material. No hay enlaces de afiliado. Lee el [aviso completo](AVISO.md).

![¿Cuál elegir?](diagramas/07-cual-elegir.svg)

## Por dónde empezar

| Paso | Carpeta | Qué encuentras |
| --- | --- | --- |
| 1 | [00-conceptos](00-conceptos/README.md) | Qué es desplegar, explicado desde cero, con diagramas |
| 2 | [app-ejemplo](app-ejemplo/README.md) | Una app mínima de Express para practicar |
| 3 | [01-hostinger](01-hostinger/README.md) | Hosting tradicional: sitio estático, PHP o app de Node |
| 4 | [02-vercel](02-vercel/README.md) | Despliegue automático por Git, ideal para frontend |
| 5 | [03-render](03-render/README.md) | Backend y base de datos en una plataforma |
| 6 | [04-railway](04-railway/README.md) | Backend y base de datos en una plataforma |
| 7 | [05-vps](05-vps/README.md) | Tu propio servidor, armado pieza por pieza |
| Extra | [comparativa.md](comparativa.md) | Tabla para decidir y quién se encarga de qué |
| Extra | [glosario.md](glosario.md) | Las palabras que vas a escuchar, en una línea cada una |
| Extra | [pdf](pdf/) | Toda la guía en un solo PDF para leer sin conexión |

Si es tu primera vez, lee los conceptos, corre la app de ejemplo en tu computadora y después elige **una sola** plataforma para tu primer despliegue. No necesitas hacer las cinco.

## Probar la app en tu computadora

Necesitas [Node.js](https://nodejs.org/) 20 o más reciente y [Git](https://git-scm.com/).

```bash
git clone https://github.com/UrielGGarcia/despliegue-basico.git
cd despliegue-basico/app-ejemplo
npm install
npm start
```

Abre `http://localhost:3000`. Esa dirección solo funciona en tu máquina: justo ese es el problema que resuelve el despliegue.

## Resumen rápido

| Si tu proyecto es… | Empieza por… | Por qué |
| --- | --- | --- |
| Un sitio sencillo, WordPress o PHP | Hostinger | Rentas un espacio ya configurado y subes tus archivos |
| Solo frontend (React, Next, Vue) | Vercel | Cada `git push` publica el sitio sin que toques un servidor |
| Backend con base de datos | Render o Railway | Corren tu servidor y tu base de datos en el mismo lugar |
| Algo que exige control total | VPS | Es una computadora completa: tú decides y tú la cuidas |

## Sobre la vigencia de esta guía

Los paneles, los nombres de los botones, los planes y los precios de estas plataformas **cambian con frecuencia**. Cada guía se redactó a partir de la documentación oficial de cada servicio, revisada en **diciembre de 2026**, y enlaza a esa documentación para que confirmes los pasos actuales. Las guías no incluyen precios por esa razón.

Los pasos de cada plataforma no se ejecutaron en una cuenta real al escribir este material; la app de ejemplo sí se ejecutó y probó en Node 26 con Express 5. Si encuentras un paso que ya cambió, abre un *issue* en este repositorio.

## Autor

Hecho por [Uriel Garcia](https://www.facebook.com/UrielGGarcia344) · [DakDev](https://github.com/UrielGGarcia).
