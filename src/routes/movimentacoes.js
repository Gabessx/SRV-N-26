
// Importa o Express.
const express = require("express");

// Importa a conexão com o banco de dados.
const db = require("../database/conexao");

// Cria um roteador para as movimentações.
const router = express.Router();

// GET: Lista as movimentações com opção de filtros.
router.get("/", (req, res) => {

    try {

        const { tipo, data } = req.query;

        let sql = `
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
            WHERE 1 = 1
        `;

        const parametros = [];

        // Filtra pelo tipo de movimentação.
        if (tipo === "entrada" || tipo === "saida") {
            sql += " AND movimentacoes.tipo = ?";
            parametros.push(tipo);
        }

        // Filtra pela data.
        if (data && /^\d{4}-\d{2}-\d{2}$/.test(data)) {
            sql += " AND date(movimentacoes.data) = ?";
            parametros.push(data);
        }

        sql += " ORDER BY movimentacoes.data DESC, movimentacoes.id DESC";

        const movimentacoes = db.prepare(sql).all(...parametros);

        res.json(movimentacoes);

    } catch (erro) {

        console.error("Erro ao listar movimentações:", erro);

        res.status(500).json({
            erro: "Não foi possível listar as movimentações."
        });
    }
});

// POST: Registra uma entrada ou saída de estoque.
router.post("/", (req, res) => {

    try {

        const { produto_id, tipo, quantidade, motivo } = req.body;

        // Valida os dados recebidos.
        if (
            !Number.isInteger(Number(produto_id)) ||
            Number(produto_id) <= 0 ||
            !["entrada", "saida"].includes(tipo) ||
            !Number.isInteger(quantidade) ||
            quantidade <= 0 ||
            (motivo !== undefined && typeof motivo !== "string")
        ) {

            return res.status(400).json({
                erro: "Informe dados válidos para a movimentação."
            });
        }

        // Inicia uma transação para manter os dados consistentes.
        const registrarMovimentacao = db.transaction(() => {

            // Busca o produto informado.
            const produto = db.prepare(`
                SELECT id, nome, quantidade
                FROM produtos
                WHERE id = ?
            `).get(Number(produto_id));

            if (!produto) {
                throw new Error("PRODUTO_NAO_ENCONTRADO");
            }

            // Verifica se existe estoque suficiente para a saída.
            if (tipo === "saida" && produto.quantidade < quantidade) {
                throw new Error("ESTOQUE_INSUFICIENTE");
            }

            // Atualiza a quantidade em estoque.
            const novaQuantidade = tipo === "entrada"
                ? produto.quantidade + quantidade
                : produto.quantidade - quantidade;

            db.prepare(`
                UPDATE produtos
                SET quantidade = ?
                WHERE id = ?
            `).run(novaQuantidade, produto.id);

            // Registra a movimentação no histórico.
            const resultado = db.prepare(`
                INSERT INTO movimentacoes (
                    produto_id,
                    tipo,
                    quantidade,
                    motivo
                )
                VALUES (?, ?, ?, ?)
            `).run(
                produto.id,
                tipo,
                quantidade,
                motivo ? motivo.trim() : null
            );

            return {
                id: resultado.lastInsertRowid,
                produto: produto.nome,
                tipo,
                quantidade,
                estoqueAtualizado: novaQuantidade
            };
        });

        // Executa a transação.
        const resultado = registrarMovimentacao();

        res.status(201).json({
            mensagem: "Movimentação registrada com sucesso!",
            movimentacao: resultado
        });

    } catch (erro) {

        console.error("Erro ao registrar movimentação:", erro);

        if (erro.message === "PRODUTO_NAO_ENCONTRADO") {
            return res.status(404).json({
                erro: "Produto não encontrado."
            });
        }

        if (erro.message === "ESTOQUE_INSUFICIENTE") {
            return res.status(400).json({
                erro: "Estoque insuficiente para realizar essa saída."
            });
        }

        res.status(500).json({
            erro: "Não foi possível registrar a movimentação."
        });
    }
});

// Disponibiliza as rotas para o servidor.
module.exports = router;