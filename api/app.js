const http = require('http');
const express = require('express');
const cors = require("cors");

const app = express();
app.use(cors())

const usuarios = [
    {
        id: 1,
        nome: 'José',
        idade: 40
    },

    {
        id: 2,
        nome: 'Maria',
        idade: 22
    },

    {
        id: 3,
        nome: 'Lucas',
        idade: 10
    }
]

app.get('/', (req, res) => {
    res.json(usuarios);
})

http.createServer(app).listen(3000, () => {
    console.log("Servidor iniciado");
    
})