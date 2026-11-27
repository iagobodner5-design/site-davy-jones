const express = require("express");
const path = require("path");

const app = express();

// Permite receber dados em JSON
app.use(express.json());

// Conecta o Front-end
app.use(express.static(path.join(__dirname, "../-FRONTEND")));

// =================================
// ARMAZENAMENTO
// =================================

let recomendacoes = [];
let proximoId = 1;

let contatos = [];
let proximoIdContato = 1;


// =================================
// FUNÇÃO - VALIDAR LINK DO YOUTUBE
// =================================

function extrairIdYoutube(link) {

    try {
        const url = new URL(link);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
            return null;
        }

        const dominio = url.hostname.toLowerCase();
        let id = "";

        if (dominio === "youtu.be") {

            id = url.pathname.split("/")[1];

        } else if (
            dominio === "youtube.com" ||
            dominio === "www.youtube.com" ||
            dominio === "m.youtube.com"
        ) {

            id = url.searchParams.get("v");

            if (!id) {
                const partes = url.pathname.split("/");

                if (["shorts", "embed", "live"].includes(partes[1])) {
                    id = partes[2];
                }
            }

        } else {
            return null;
        }

        return /^[a-zA-Z0-9_-]{11}$/.test(id || "") ? id : null;

    } catch {
        return null;
    }

}


// =================================
// GET - CONSULTAR RECOMENDAÇÕES
// =================================

app.get("/api/recomendacoes", (req, res) => {

    res.json(recomendacoes);

});


// =================================
// POST - CADASTRAR RECOMENDAÇÃO
// =================================

app.post("/api/recomendacoes", (req, res) => {

    const { nome, link } = req.body;

    if (
        typeof nome !== "string" ||
        typeof link !== "string" ||
        !nome.trim() ||
        !link.trim()
    ) {

        return res.status(400).json({
            mensagem: "Preencha todos os campos!"
        });

    }

    const idVideo = extrairIdYoutube(link.trim());

    if (!idVideo) {

        return res.status(400).json({
            mensagem: "Insira um link válido do YouTube!"
        });

    }

    const novaRecomendacao = {
        id: proximoId++,
        nome: nome.trim(),
        link: link.trim()
    };

    recomendacoes.push(novaRecomendacao);

    res.status(201).json({
        mensagem: "Recomendação cadastrada com sucesso!",
        recomendacao: novaRecomendacao
    });

});


// =================================
// DELETE - EXCLUIR RECOMENDAÇÃO
// =================================

app.delete("/api/recomendacoes/:id", (req, res) => {

    const id = Number(req.params.id);

    const indice = recomendacoes.findIndex(
        video => video.id === id
    );

    if (indice === -1) {

        return res.status(404).json({
            mensagem: "Recomendação não encontrada!"
        });

    }

    recomendacoes.splice(indice, 1);

    res.json({
        mensagem: "Recomendação removida com sucesso!"
    });

});


// =================================
// POST - CADASTRAR CONTATO
// =================================

app.post("/api/contatos", (req, res) => {

    const {
        nome,
        email,
        idade,
        nivelMago,
        opiniao,
        sexo,
        mensagem
    } = req.body;

    if (
        typeof nome !== "string" ||
        !nome.trim() ||
        typeof email !== "string" ||
        !email.trim() ||
        !email.includes("@") ||
        !idade ||
        !nivelMago ||
        !opiniao ||
        typeof mensagem !== "string" ||
        !mensagem.trim()
    ) {

        return res.status(400).json({
            mensagem: "Preencha corretamente os campos obrigatórios!"
        });

    }

    const novoContato = {
        id: proximoIdContato++,
        nome: nome.trim(),
        email: email.trim(),
        idade,
        nivelMago,
        opiniao,
        sexo,
        mensagem: mensagem.trim()
    };

    contatos.push(novoContato);

    res.status(201).json({
        mensagem: "Mensagem enviada com sucesso!"
    });

});


// =================================
// INICIAR SERVIDOR
// =================================

app.listen(3000, () => {

    console.log("Servidor iniciado na porta 3000!");

});