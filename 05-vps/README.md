# VPS: tu propio servidor

**En una frase:** rentas una computadora completa en la nube, entras por terminal e instalas tú mismo todo lo que tu app necesita.

![Cómo queda armado un VPS](../diagramas/06-vps.svg)

## Cuándo conviene

- Quieres entender cómo funciona un servidor por dentro.
- Tu proyecto necesita algo que las plataformas no permiten.
- Vas a alojar varios proyectos en la misma máquina.

**VPS** significa *servidor privado virtual*. A diferencia de las otras opciones, aquí nadie instala, configura ni actualiza nada por ti. Ganas control y, con él, la responsabilidad de la seguridad, los respaldos y el mantenimiento. Si es tu primer despliegue, haz antes el de [Render](../03-render/README.md) o [Railway](../04-railway/README.md).

Esta guía usa **Ubuntu LTS**, la opción más común y la que ofrecen casi todos los proveedores. Los comandos que empiezan con `$` se ejecutan en el servidor.

## Lo que vas a armar

| Pieza | Qué hace |
| --- | --- |
| **SSH** | La puerta por la que entras a la terminal del servidor |
| **Firewall (UFW)** | Deja pasar solo las conexiones necesarias |
| **Node.js** | Ejecuta tu app |
| **PM2** | Mantiene la app encendida y la reinicia si se cae o si el servidor se reinicia |
| **Nginx** | Recibe las visitas en los puertos 80 y 443 y las reenvía a tu app |
| **Certbot** | Obtiene y renueva el certificado HTTPS |

## Paso 1 · Contratar el servidor

Elige un proveedor de VPS, selecciona **Ubuntu LTS** como sistema operativo y el plan más pequeño: para la app de ejemplo sobra. Al terminar tendrás una **dirección IP** y la forma de entrar como usuario `root`.

## Paso 2 · Entrar por primera vez

Desde la terminal de tu computadora:

```bash
ssh root@LA_IP_DE_TU_SERVIDOR
```

Acepta la huella del servidor escribiendo `yes`.

## Paso 3 · Crear tu usuario

Trabajar siempre como `root` es peligroso: un error o un acceso indebido tiene poder total. Crea un usuario propio con permiso de administrador.

```bash
$ adduser uriel
$ usermod -aG sudo uriel
```

## Paso 4 · Entrar con llave en lugar de contraseña

Una llave SSH es mucho más difícil de adivinar que una contraseña. En **tu computadora**:

```bash
ssh-keygen -t ed25519 -C "tu-correo@ejemplo.com"
ssh-copy-id uriel@LA_IP_DE_TU_SERVIDOR
```

Comprueba que entras sin que pida la contraseña del servidor:

```bash
ssh uriel@LA_IP_DE_TU_SERVIDOR
```

**Solo cuando eso funcione,** desactiva la entrada por contraseña y la entrada directa de `root`:

```bash
$ sudo nano /etc/ssh/sshd_config
```

Deja estas dos líneas así:

```
PermitRootLogin no
PasswordAuthentication no
```

```bash
$ sudo systemctl restart ssh
```

No cierres tu sesión actual hasta comprobar, en otra terminal, que puedes volver a entrar. Si te equivocas aquí puedes quedarte fuera del servidor.

## Paso 5 · Actualizar el sistema

```bash
$ sudo apt update && sudo apt upgrade -y
```

## Paso 6 · Activar el firewall

Permite solo SSH (22), HTTP (80) y HTTPS (443). **Primero permite SSH y después activa,** o te quedarás fuera.

```bash
$ sudo ufw allow OpenSSH
$ sudo ufw allow 80
$ sudo ufw allow 443
$ sudo ufw enable
$ sudo ufw status
```

El puerto 3000 de tu app **no** se abre: solo Nginx hablará con ella desde dentro del servidor.

## Paso 7 · Instalar Node.js

Con el repositorio de NodeSource obtienes la versión LTS actual:

```bash
$ curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
$ sudo apt install -y nodejs
$ node -v
```

## Paso 8 · Traer tu proyecto

```bash
$ sudo apt install -y git
$ cd ~
$ git clone https://github.com/UrielGGarcia/despliegue-basico.git
$ cd despliegue-basico/app-ejemplo
$ npm ci --omit=dev
```

`npm ci` instala exactamente las versiones del `package-lock.json`, y `--omit=dev` deja fuera las dependencias de desarrollo.

## Paso 9 · Mantener la app encendida con PM2

Si arrancas la app con `npm start` y cierras la terminal, la app se apaga. PM2 la mantiene viva.

```bash
$ sudo npm install -g pm2
$ cp ../05-vps/archivos/ecosystem.config.cjs .
$ pm2 start ecosystem.config.cjs
$ pm2 status
```

Para que vuelva a arrancar cuando el servidor se reinicie:

```bash
$ pm2 startup
```

PM2 imprime un comando que empieza con `sudo env ...`. **Cópialo y ejecútalo.** Después guarda el estado:

```bash
$ pm2 save
```

Comprueba que la app responde dentro del servidor:

```bash
$ curl http://127.0.0.1:3000/salud
```

Debe responder `{"ok":true}`.

## Paso 10 · Poner Nginx al frente

```bash
$ sudo apt install -y nginx
$ sudo cp ~/despliegue-basico/05-vps/archivos/nginx-app.conf /etc/nginx/sites-available/app-ejemplo
$ sudo nano /etc/nginx/sites-available/app-ejemplo
```

Cambia `tudominio.com` por tu dominio. Si todavía no tienes uno, pon la IP del servidor en `server_name`. Después activa el sitio:

```bash
$ sudo ln -s /etc/nginx/sites-available/app-ejemplo /etc/nginx/sites-enabled/
$ sudo rm /etc/nginx/sites-enabled/default
$ sudo nginx -t
$ sudo systemctl reload nginx
```

`nginx -t` revisa que la configuración no tenga errores **antes** de aplicarla. Abre `http://LA_IP_DE_TU_SERVIDOR` en el navegador: ya debe verse la página.

## Paso 11 · Apuntar tu dominio

En el panel donde compraste el dominio, crea dos registros DNS de tipo **A**:

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `@` | A | La IP de tu servidor |
| `www` | A | La IP de tu servidor |

La propagación puede tardar desde unos minutos hasta algunas horas.

## Paso 12 · Activar HTTPS

Cuando el dominio ya abra tu página por HTTP:

```bash
$ sudo apt install -y certbot python3-certbot-nginx
$ sudo certbot --nginx -d tudominio.com -d www.tudominio.com
```

Certbot obtiene el certificado, modifica la configuración de Nginx y redirige HTTP a HTTPS. Los certificados duran poco y se renuevan solos; comprueba que la renovación funciona:

```bash
$ sudo certbot renew --dry-run
```

## Paso 13 · Publicar un cambio

Aquí no hay publicación automática. Cada vez que subas un cambio a GitHub, entra al servidor y ejecuta:

```bash
$ bash ~/despliegue-basico/05-vps/archivos/actualizar.sh
```

El script trae el código nuevo, instala dependencias y recarga la app con PM2 sin cortar el servicio. Más adelante puedes automatizarlo con GitHub Actions.

## Mantenimiento: lo que ahora te toca a ti

| Cada cuánto | Qué hacer |
| --- | --- |
| Cada semana | `sudo apt update && sudo apt upgrade -y`, y revisar `pm2 logs` |
| Cada mes | Comprobar espacio en disco con `df -h` y que los respaldos se estén generando |
| Siempre | Respaldar la base de datos **fuera** del servidor |
| Siempre | Mantener cerrado todo puerto que no uses |

Comandos que vas a usar seguido:

```bash
$ pm2 status                    # ¿está corriendo?
$ pm2 logs app-ejemplo          # qué imprime la app
$ pm2 restart app-ejemplo       # reiniciarla
$ sudo systemctl status nginx   # estado de Nginx
$ sudo tail -f /var/log/nginx/error.log
```

## Problemas comunes

| Síntoma | Qué revisar |
| --- | --- |
| `502 Bad Gateway` | La app no está corriendo (`pm2 status`) o el puerto de `proxy_pass` no coincide |
| El sitio no abre desde fuera | El firewall no permite 80 o 443, o el proveedor tiene su propio firewall en el panel |
| Certbot falla | El dominio todavía no apunta a la IP del servidor |
| La app desaparece al reiniciar | Faltó ejecutar `pm2 startup` y `pm2 save` |
| Te quedaste fuera por SSH | Entra desde la consola web del proveedor y corrige `sshd_config` |
| `nginx -t` marca error | Revisa llaves `{}` y puntos y coma en el archivo de configuración |

## Documentación oficial

- [Node.js: descargas e instalación](https://nodejs.org/en/download)
- [PM2: inicio rápido](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [Nginx: guía para principiantes](https://nginx.org/en/docs/beginners_guide.html)
- [Certbot: instrucciones](https://certbot.eff.org/instructions)
- [Documentación de Ubuntu Server](https://ubuntu.com/server/docs)
