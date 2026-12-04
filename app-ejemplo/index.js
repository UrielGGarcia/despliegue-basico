import express from "express";
import os from "node:os";

const app = express();

// 1. El puerto lo decide la plataforma. En tu computadora será el 3000.
const PORT = process.env.PORT || 3000;

// 2. Una variable de entorno de ejemplo, para comprobar que llegan al servidor.
const MENSAJE = process.env.MENSAJE || "Hola desde mi primer despliegue";

// 3. Archivos estáticos: todo lo que esté en /public se sirve tal cual.
app.use(express.static("public"));

// 4. Una ruta de API que responde JSON.
app.get("/api/estado", (req, res) => {
  res.json({
    mensaje: MENSAJE,
    servidor: os.hostname(),
    node: process.version,
    encendidoHace: `${Math.round(process.uptime())} s`,
    fecha: new Date().toISOString(),
  });
});

// 5. Ruta de salud: sirve para que la plataforma sepa que la app está viva.
app.get("/salud", (req, res) => {
  res.json({ ok: true });
});

// 6. Escucha en 0.0.0.0 para aceptar conexiones de fuera de la máquina.
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor listo en el puerto ${PORT}`);
});

// 7. Se exporta la app para las plataformas que la importan en lugar de arrancarla.
export default app;
