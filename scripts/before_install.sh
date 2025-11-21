#!/bin/bash
# Instalar dependencias del sistema
echo "Instalando dependencias del sistema..."
sudo apt-get update
sudo apt-get install -y nodejs npm

# Instalar PM2 globalmente
sudo npm install -g pm2

# Navegar al directorio de la aplicación
cd /home/ubuntu/backend_express_envolplastic_api

# Instalar dependencias de Node.js
echo "Instalando dependencias de Node.js..."
npm install

echo "Instalación completada."