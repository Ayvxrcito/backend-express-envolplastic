#!/bin/bash
# Validar que el servicio esté corriendo
echo "Validando servicio..."

sleep 10

# Verificar si la aplicación está respondiendo en /health
response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/health)

if [ $response -eq 200 ]; then
    echo "✅ Servicio funcionando correctamente - Health Check OK"
    exit 0
else
    echo "❌ Error: Servicio no responde correctamente. Código HTTP: $response"
    exit 1
fi