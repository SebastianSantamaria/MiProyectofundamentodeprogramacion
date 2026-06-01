const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const contactosFile = "./data/contactos.json";

function leerContactos() {
    return JSON.parse(fs.readFileSync(contactosFile, "utf8"));
}

function guardarContactos(contactos) {
    fs.writeFileSync(contactosFile, JSON.stringify(contactos, null, 2));
}

app.post("/api/contacto", (req, res) => {
    const contactos = leerContactos();

    const nuevoContacto = {
        id: contactos.length + 1,
        nombre: req.body.nombre,
        correo: req.body.correo,
        mensaje: req.body.mensaje,
        fecha: new Date().toLocaleString()
    };

    contactos.push(nuevoContacto);
    guardarContactos(contactos);

    res.json({
        success: true,
        mensaje: "Mensaje guardado correctamente"
    });
});

app.get("/api/contacto", (req, res) => {
    const contactos = leerContactos();
    res.json(contactos);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});