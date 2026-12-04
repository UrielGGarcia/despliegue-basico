# App de ejemplo

Una app mínima de **Express 5** para practicar el despliegue. Sirve una página, una ruta de API y una ruta de salud. Es la misma app en las cinco guías, para que compares las plataformas y no el código.

## Estructura

```
app-ejemplo/
├── index.js            el servidor
├── public/index.html   la página que ve el visitante
├── package.json        dependencias y comando de arranque
├── .env.example        variables que la app entiende
└── package-lock.json   versiones exactas instaladas
```

## Correrla en tu computadora

```bash
npm install
npm start
```

| Dirección | Qué responde |
| --- | --- |
| `http://localhost:3000/` | La página |
| `http://localhost:3000/api/estado` | JSON con el mensaje, el servidor y la versión de Node |
| `http://localhost:3000/salud` | `{"ok":true}` |

Para cambiar el puerto o el mensaje sin tocar el código:

```bash
PORT=4000 MENSAJE="Hola mundo" npm start
```

En Windows (PowerShell): `$env:PORT=4000; $env:MENSAJE="Hola mundo"; npm start`

## Las cuatro cosas que la hacen desplegable

Estas cuatro líneas son las que más fallan en un primer despliegue. Revísalas en tu propio proyecto.

**1. El puerto viene de una variable de entorno.** La plataforma decide en qué puerto corre tu app y te lo pasa en `PORT`. Si lo dejas fijo, la app arranca pero nadie puede entrar.

```js
const PORT = process.env.PORT || 3000;
```

**2. Escucha en `0.0.0.0`.** Si escuchas solo en `localhost`, la app solo acepta conexiones desde dentro de la misma máquina.

```js
app.listen(PORT, "0.0.0.0", () => { ... });
```

**3. Existe el comando `start`.** Casi todas las plataformas arrancan tu app con `npm start`.

```json
"scripts": { "start": "node index.js" }
```

**4. Declara la versión de Node.** Así la plataforma no elige una versión vieja por ti.

```json
"engines": { "node": ">=20" }
```

Además, la app **exporta** el servidor (`export default app`), porque algunas plataformas la importan en lugar de arrancarla.

## Probada con

Node 26.13.1 y Express 5.3.0. Las tres rutas respondieron correctamente y `npm install` no reportó vulnerabilidades.
