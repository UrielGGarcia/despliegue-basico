// Configuración de PM2. Colócalo dentro de la carpeta app-ejemplo en el servidor
// y arranca la app con:  pm2 start ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: "app-ejemplo",
      script: "index.js",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        MENSAJE: "Hola desde mi VPS",
      },
    },
  ],
};
