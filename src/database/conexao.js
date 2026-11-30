// Importa o módulo responsável por trabalhar com caminhos de arquivos.
const path = require("path");

// Importa a biblioteca de conexão com o SQLite.
const Database = require("better-sqlite3");

// Define o caminho onde o banco de dados será armazenado.
const caminhoBanco = path.join(__dirname, "stockflow.db");

// Cria ou abre o banco de dados.
const db = new Database(caminhoBanco);

// Ativa a verificação das chaves estrangeiras.
db.pragma("foreign_keys = ON");

// Cria as tabelas caso ainda não existam.
db.exec(`

    -- Tabela responsável pelo cadastro dos produtos.
    CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        categoria TEXT NOT NULL,
        quantidade INTEGER NOT NULL DEFAULT 0
            CHECK (quantidade >= 0)
    );

    -- Tabela responsável pelo registro das movimentações.
    CREATE TABLE IF NOT EXISTS movimentacoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,

        produto_id INTEGER NOT NULL,

        tipo TEXT NOT NULL
            CHECK (tipo IN ('entrada', 'saida')),

        quantidade INTEGER NOT NULL
            CHECK (quantidade > 0),

        motivo TEXT,

        data TEXT NOT NULL
            DEFAULT (datetime('now', 'localtime')),

        FOREIGN KEY (produto_id)
            REFERENCES produtos(id)
            ON DELETE RESTRICT
    );

    -- Índice para facilitar a consulta das movimentações.
    CREATE INDEX IF NOT EXISTS idx_movimentacoes_data
    ON movimentacoes(data);

    -- Índice para facilitar a busca pelo produto.
    CREATE INDEX IF NOT EXISTS idx_movimentacoes_produto
    ON movimentacoes(produto_id);

`);

// Disponibiliza a conexão para os outros arquivos do projeto.
module.exports = db;