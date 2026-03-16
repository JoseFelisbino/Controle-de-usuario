const http = require('http');
const express = require('express');

const app = express();

app.get("/", (requisicao, resposta) => {
    resposta.send("Hello word");
})

http.createServer(app).listen(3000, () => {
    console.log("Servidor iniciado");
    
})