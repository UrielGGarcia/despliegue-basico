#!/usr/bin/env bash
# Trae la última versión del repositorio y reinicia la app sin cortar el servicio.
# Uso:  bash actualizar.sh
set -euo pipefail

cd "$HOME/despliegue-basico"
git pull

cd app-ejemplo
npm ci --omit=dev

pm2 reload app-ejemplo
pm2 save

echo "Listo: la app está actualizada."
