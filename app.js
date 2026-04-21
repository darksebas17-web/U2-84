import http from 'http';
import express from 'express';
import path from 'path';
import ejs from 'ejs';
import { fileURLToPath } from 'url';
import router from './router/index.js';

const app = express();
const PUERTO = 5000;

// Obtener rutas del archivo y directorio actual (ES Modules no tiene __dirname)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Establecer carpeta public como ruta estática
app.use(express.static(path.join(__dirname, 'public')));

// Usar EJS como motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Usar el router
app.use('/', router);

// Levantar servidor en puerto 5000
app.listen(PUERTO, () => {
    console.log("Inicializado el puerto " + PUERTO);
})