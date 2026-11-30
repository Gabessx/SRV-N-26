// Importa o Express.
const express = require("express");

// Importa a conexão com o banco de dados.
const db = require("../database/conexao");

// Cria um roteador para as rotas de produtos.
const router = express.Router();

// GET: Lista todos os produtos.
router.get("/", (req, res) => {

    try {

        const produtos = db.prepare(`
            SELECT id, nome, categoria, quantidade
            FROM produtos
            ORDER BY nome ASC
        `).all();

        res.json(produtos);

    } catch (erro) {

        console.error("Erro ao listar produtos:", erro);

        res.status(500).json({
            erro: "Não foi possível listar os produtos."
        });
    }
});

// POST: Cadastra um novo produto.
router.post("/", (req, res) => {

    try {

        const { nome, categoria, quantidade } = req.body;

        // Valida os campos obrigatórios.
        if (
            typeof nome !== "string" ||
            !nome.trim() ||
            typeof categoria !== "string" ||
            !categoria.trim() ||
            !Number.isInteger(quantidade) ||
            quantidade < 0
        ) {

            return res.status(400).json({
                erro: "Informe nome, categoria e quantidade válida."
            });
        }

        // Insere o produto no banco de dados.
        const resultado = db.prepare(`
            INSERT INTO produtos (nome, categoria, quantidade)
            VALUES (?, ?, ?)
        `).run(nome.trim(), categoria.trim(), quantidade);

        res.status(201).json({
            mensagem: "Produto cadastrado com sucesso!",
            id: resultado.lastInsertRowid
        });

    } catch (erro) {

        console.error("Erro ao cadastrar produto:", erro);

        res.status(500).json({
            erro: "Não foi possível cadastrar o produto."
        });
    }
});

// PUT: Atualiza os dados de um produto.
router.put("/:id", (req, res) => {

    try {

        const id = Number(req.params.id);
        const { nome, categoria } = req.body;

        if (
            !Number.isInteger(id) ||
            id <= 0 ||
            typeof nome !== "string" ||
            !nome.trim() ||
            typeof categoria !== "string" ||
            !categoria.trim()
        ) {

            return res.status(400).json({
                erro: "Informe um produto e dados válidos."
            });
        }

        const resultado = db.prepare(`
            UPDATE produtos
            SET nome = ?, categoria = ?
            WHERE id = ?
        `).run(nome.trim(), categoria.trim(), id);

        if (resultado.changes === 0) {

            return res.status(404).json({
                erro: "Produto não encontrado."
            });
        }

        res.json({
            mensagem: "Produto atualizado com sucesso!"
        });

    } catch (erro) {

        console.error("Erro ao atualizar produto:", erro);

        res.status(500).json({
            erro: "Não foi possível atualizar o produto."
        });
    }
});

// DELETE: Exclui um produto sem movimentações.
router.delete("/:id", (req, res) => {

    try {

        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {

            return res.status(400).json({
                erro: "Identificador inválido."
            });
        }

        const resultado = db.prepare(`
            DELETE FROM produtos
            WHERE id = ?
        `).run(id);

        if (resultado.changes === 0) {

            return res.status(404).json({
                erro: "Produto não encontrado."
            });
        }

        res.json({
            mensagem: "Produto excluído com sucesso!"
        });

    } catch (erro) {

        console.error("Erro ao excluir produto:", erro);

        if (erro.code === "SQLITE_CONSTRAINT_FOREIGNKEY") {

            return res.status(409).json({
                erro: "Este produto possui movimentações e não pode ser excluído."
            });
        }

        res.status(500).json({
            erro: "Não foi possível excluir o produto."
        });
    }
});

// Disponibiliza as rotas para o servidor.
module.exports = router;