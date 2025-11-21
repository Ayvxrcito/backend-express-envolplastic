#!/bin/bash
# Detener la aplicación Node.js
echo "Deteniendo aplicación Node.js..."
pm2 stop backend_express_envolplastic_api || true
pm2 delete backend_express_envolplastic_api || true
pkill -f "node.*index.js" || true
echo "Aplicación detenida."