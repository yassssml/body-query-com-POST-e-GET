// Importar pacotes/bibliotecas
import express from "express";
import dotenv from "dotenv";

import dados from "./src/data/dados.js";
const {bruxos, varinhas, pocoes, animais} = dados;
// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

// Query Parameters no Node.js - API de Hogwarts
app.get('/bruxos', (req, res) => {
    const { casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;
  
    if (casa) {
      resultado = resultado.filter(b => b.casa.toLowerCase() === casa.toLowerCase());
    }
  
    if (ano) {
      resultado = resultado.filter(b => b.ano == ano);
    }
  
    if (especialidade) {
      resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});

// Rota principal GET para "/"
app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});


app.post("/bruxos", (req, res) => {
    const { nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } = req.body;

    if (!nome || !casa || !ano || !vivo){
        return res.status(400).json({
            sucess: false,
            message: "nome, casa, ano e estar vivo são obrigatórios para um bruxo!"
        });
    }

    const novoBruxo = {
        id: bruxos.length + 1,
        nome: nome,
        casa: casa,
        ano: parseInt(ano),
        varinha: varinha || "Ainda não definida",
        mascote: mascote || "Ainda nâo definido.",
        patrono: patrono || "Ainda não descoberto.",
        especialidade: especialidade || "Ainda não realizada.",
        vivo: vivo
    }
     bruxos.push(novoBruxo);

     res.status(201).json({
        sucess: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo
     })
});
//Rotas de varinhas
app.get('/varinhas', (req, res) => {
  const { material, nucleo } = req.query;
  let resultado = varinhas;

  if (material) {
    resultado = resultado.filter(b => b.material.toLowerCase().includes(material.toLowerCase()));
  }

  if (nucleo) {
    resultado = resultado.filter(b => b.nucleo.toLowerCase().includes(nucleo.toLowerCase()));
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});
//Rotas poções
app.get('/pocoes', (req, res) => {
  const { nome, efeito } = req.query;
  let resultado = pocoes;

  if (nome) {
    resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
  }

  if (efeito) {
    resultado = resultado.filter(b => b.efeito.toLowerCase().includes(efeito.toLowerCase()));
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

//Rotas animais
app.get('/animais', (req, res) => {
  const { nome, tipo } = req.query;
  let resultado = animais;

  if (nome) {
    resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
  }

  if (tipo) {
    resultado = resultado.filter(b => b.tipo.toLowerCase().includes(tipo.toLowerCase()));
  }

  res.status(200).json({
    total: resultado.length,
    data: resultado
  });
});

//post varinhas
app.post("/varinhas", (req, res) => {
  const { material, nucleo, comprimento } = req.body;

  if (!material || !nucleo || !comprimento){
      return res.status(400).json({
          sucess: false,
          message: "material, nucleo e comprimento são obrigatórios para a criação da varinha!"
      });
  }

  const novaVarinha = {
      id: varinhas.length + 1,
      material: material,
      nucleo: nucleo,
      comprimento: comprimento,
      
  }
   varinhas.push(novaVarinha);

   res.status(201).json({
      sucess: true,
      message: "Nova varinha adicionada a Hogwarts!",
      data: novaVarinha
   })
});


// Aqui vão todas suas Rotas


// Iniciar servidor escutando na porta definida
app.listen(serverPort, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});