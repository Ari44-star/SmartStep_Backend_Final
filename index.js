const express = require('express');
const app = express();
app.use(express.json()); // Vital: permite que el servidor entienda datos JSON

const port = process.env.PORT || 3000;

// Variable "memoria" donde se guardará la distancia actual
let ultimaDistancia = 0;

// 1. RUTA PARA RECIBIR DATOS (POST)
// Aquí es donde el ESP32 o Wokwi enviará la distancia
app.post('/api/sensor', (req, res) => {
    const { distancia } = req.body; // Recibe el dato del cuerpo del mensaje
    ultimaDistancia = distancia;    // Lo guarda en la memoria del servidor
    console.log(`Distancia recibida: ${distancia} cm`);
    res.send({ mensaje: "Dato guardado correctamente" });
});

// 2. RUTA PARA ENTREGAR DATOS (GET)
// Aquí es donde tu App de Visual Studio pedirá el dato
app.get('/api/sensor', (req, res) => {
    res.json({
        distancia: ultimaDistancia,
        unidad: "cm"
    });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en puerto ${port}`);
});