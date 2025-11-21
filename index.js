import 'dotenv/config';
import express from "express";
import routerUsuarios from './router/usuarios.route.js';
import routerCategoria from './router/categoria.route.js';
import routerPersonas from './router/personas.route.js';
import routerProductos from './router/productos.route.js';
import routerVentas from './router/cabecera.route.js';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const puertoApp = process.env.SERVER_PORT;
const apiUrl = process.env.SERVER_API_NAME;

// HEALTH CHECK ENDPOINT - Agrega esto AL PRINCIPIO
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'backend_express_envolplastic_api',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Endpoint(CRUD) para Usuarios
app.use(`${apiUrl}/usuarios`, routerUsuarios);

// Crear un Endpoint para categorias (CRUD)
// Repository, Services, Controller, Router, index.js
// Crear la Tabla categoria en mysql
// Probar desde Postman
app.use(`${apiUrl}/categoria`, routerCategoria);
// -5 DASH

// endpoint para personas
app.use(`${apiUrl}/personas`, routerPersonas);

// Endpoint para productos
app.use(`${apiUrl}/productos`, routerProductos);

// Endpoint para Ventas
app.use(`${apiUrl}/ventas`, routerVentas);

if (process.env.NODE_ENV !== 'test') {
  app.listen(puertoApp || 3000, ()=>{
      console.log(`Servidor iniciado correctamente`);
      console.log(`http://localhost:${puertoApp}`);
  });
}
export default app;
