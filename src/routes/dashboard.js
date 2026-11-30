// Importa o Express.
const express = require("express");

// Importa a conexão com o banco de dados.
const db = require("../database/conexao");

// Cria um roteador para o dashboard.
const router = express.Router();

// GET: Busca os indicadores e as últimas movimentações.
router.get("/", (req, res) => {

    try {

        // Consulta o total de produtos cadastrados.
        const totalProdutos = db.prepare(`
            SELECT COUNT(*) AS total
            FROM produtos
        `).get().total;

        // Consulta a quantidade de unidades que entraram neste mês.
        const entradasMes = db.prepare(`
            SELECT COALESCE(SUM(quantidade), 0) AS total
            FROM movimentacoes
            WHERE tipo = 'entrada'
            AND data >= date('now', 'localtime', 'start of month')
            AND data < date('now', 'localtime', 'start of month', '+1 month')
        `).get().total;

        // Consulta a quantidade de unidades que saíram neste mês.
        const saidasMes = db.prepare(`
            SELECT COALESCE(SUM(quantidade), 0) AS total
            FROM movimentacoes
            WHERE tipo = 'saida'
            AND data >= date('now', 'localtime', 'start of month')
            AND data < date('now', 'localtime', 'start of month', '+1 month')
        `).get().total;

        // Conta os produtos com estoque igual ou inferior a 5 unidades.
        const estoqueBaixo = db.prepare(`
            SELECT COUNT(*) AS total
            FROM produtos
            WHERE quantidade <= 5
        `).get().total;

        // Consulta as cinco movimentações mais recentes.
        const ultimasMovimentacoes = db.prepare(`
            SELECT
                movimentacoes.id,
                movimentacoes.data,
                movimentacoes.tipo,
                movimentacoes.quantidade,
                movimentacoes.motivo,
                produtos.nome AS produto_nome
            FROM movimentacoes
            INNER JOIN produtos
                ON movimentacoes.produto_id = produtos.id
            ORDER BY movimentacoes.data DESC, movimentacoes.id DESC
            LIMIT 5
        `).all();

        // Envia os dados para o frontend.
        res.json({
            totalProdutos,
            entradasMes,
            saidasMes,
            estoqueBaixo,
            ultimasMovimentacoes
        });

    } catch (erro) {

        console.error("Erro ao carregar dashboard:", erro);

        res.status(500).json({
            erro: "Não foi possível carregar os dados do dashboard."
        });
    }
});

// Disponibiliza as rotas para o servidor.
module.exports = router;