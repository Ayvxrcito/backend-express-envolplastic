#!/bin/bash
# Iniciar la aplicación
echo "Iniciando aplicación Node.js..."

cd /home/ubuntu/backend_express_envolplastic_api

# Crear archivo .env si no existe
if [ ! -f .env ]; then
    cat > .env << EOF
SERVER_API_NAME=7spi/v1
SERVER_PORT=3000
BD_HOST=localhost
BD_USER=root
BD_DATABASE=db_envolplastic
BD_PASSWORD=
BD_PORT=3306
NODE_ENV=production
EOF
fi

# Iniciar aplicación con PM2
pm2 start index.js --name "backend_express_envolplastic_api"
pm2 save
pm2 startup

echo "Aplicación iniciada con PM2"