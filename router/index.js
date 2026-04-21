import express from 'express';
import fs from 'fs';

const router = express.Router();

// Leer archivo JSON con datos de alumnos
const datos = JSON.parse(fs.readFileSync('alumnos.json', 'utf-8'));

// Objeto con datos compartidos para todas las vistas (header y footer)
const partialsData = {
    titulo: ["Home Page", "Listado Alumnos", "Nombre"],
    menu: [
        { texto: "API Alumnos", url: "/api/datos" },
        { texto: "Nombre", url: "/nombre" }
    ],
    year: new Date().getFullYear(),
    autor: "Alexis Sebastian Escalera Ibarra"
}

// ---- PETICIONES ----

// Ruta principal - renderiza index.ejs, título[0] = "Home Page"
router.get('/', (req, res) => {
    const id = { id: 0 }
    res.render('index', { ...partialsData, ...id });
})

// Ruta listado - renderiza listado.ejs, título[1] = "Listado Alumnos"
router.get('/api/datos', (req, res) => {
    const id = { id: 1 }
    res.render('listado', {
        ...partialsData,
        datos,
        ...id
    })
})

// Ruta nombre - renderiza nombre.ejs, título[2] = "Nombre"
router.get('/nombre', (req, res) => {
    const id = { id: 2 }
    let nombre = { "nombre": "Alexis Sebastian Escalera Ibarra" }
    res.render('nombre', {
        ...partialsData, ...nombre, ...id
    })
})

export default router;