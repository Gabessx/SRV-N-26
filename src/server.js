// Importa o Express.
const express = require("express");

// Importa o módulo path para trabalhar com caminhos.
const path = require("path");

// Importa a conexão com o banco de dados.
const db = require("./database/conexao");

// Importa as rotas de produtos.
const rotasProdutos = require("./routes/produtos");

// Importa as rotas de movimentações.
const rotasMovimentacoes = require("./routes/movimentacoes");

// Importa as rotas do dashboard.
const rotasDashboard = require("./routes/dashboard");

// Cria a aplicação Express.
const app = express();

// Define a porta do servidor.
const PORT = process.env.PORT || 3000;

// Permite receber dados no formato JSON.
app.use(express.json());

// Disponibiliza as rotas de produtos na API.
app.use("/api/produtos", rotasProdutos);

// Disponibiliza as rotas de movimentações.
app.use("/api/movimentacoes", rotasMovimentacoes);

// Disponibiliza as rotas do dashboard.
app.use("/api/dashboard", rotasDashboard);

// Disponibiliza os arquivos da pasta public.
app.use(express.static(path.join(__dirname, "../public")));

// Rota para verificar se o servidor está funcionando.
app.get("/api/status", (req, res) => {
    res.json({
        mensagem: "Servidor StockFlow funcionando!",
        banco: db.open ? "Conectado" : "Desconectado"
    });
});

// Inicia o servidor.
app.listen(PORT, () => {
    console.log("------------------------------------");
    console.log("       STOCKFLOW INICIADO");
    console.log("------------------------------------");
    console.log(`Servidor: http://localhost:${PORT}`);
    console.log("Banco de dados: conectado");
    console.log("------------------------------------");
});