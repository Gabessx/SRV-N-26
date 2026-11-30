<div align="center">

# 📦 StockFlow

### Sistema de Gestão e Controle de Estoque

Controle de produtos, entradas, saídas e histórico de movimentações em uma única aplicação.

[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

**Aplicação:** [Acessar StockFlow](https://srv-n-26-phkh.onrender.com/) · **Repositório:** [GitHub](https://github.com/Gabessx/SRV-N-26)

</div>

---

## 📋 Sobre o projeto

O **StockFlow** é uma aplicação web desenvolvida para facilitar o gerenciamento de estoque. O sistema permite cadastrar produtos, acompanhar quantidades disponíveis e registrar entradas e saídas, mantendo um histórico das movimentações realizadas.

O projeto foi desenvolvido como atividade acadêmica, utilizando **Node.js**, **Express** e **SQLite**, com uma interface construída em HTML, CSS e JavaScript.

> **Escopo:** o StockFlow é voltado ao controle de estoque. Não possui módulo de vendas.

## ✨ Funcionalidades

- **Dashboard:** visualização do total de produtos, entradas e saídas do mês, itens com estoque baixo e movimentações recentes.
- **Produtos:** cadastro, consulta, edição e exclusão de produtos.
- **Entradas:** registro de quantidades adicionadas ao estoque.
- **Saídas:** registro de quantidades retiradas do estoque.
- **Histórico:** consulta das movimentações, com filtros por tipo e data.
- **Validações:** verificação dos dados enviados e bloqueio de saídas acima da quantidade disponível.
- **Integridade dos dados:** atualização do estoque e registro da movimentação executados em uma transação no banco de dados.
- **Proteção de registros:** produtos vinculados a movimentações não podem ser excluídos.

## 🖥️ Telas do sistema

| Tela | Descrição |
|---|---|
| Dashboard | Indicadores gerais e últimas movimentações |
| Produtos | Cadastro e gerenciamento dos produtos |
| Movimentações | Registro de entradas e saídas |
| Histórico | Consulta e filtragem das movimentações registradas |

## 🧰 Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente de execução JavaScript no servidor |
| [Express 5](https://expressjs.com/) | Criação do servidor e das rotas da API |
| [SQLite](https://www.sqlite.org/) | Banco de dados relacional |
| [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) | Integração entre Node.js e SQLite |
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e layout |
| JavaScript | Interatividade e comunicação com a API |
| [Font Awesome](https://fontawesome.com/) | Ícones da interface |
| [Render](https://render.com/) | Hospedagem da aplicação |

## 🗂️ Estrutura do projeto

```text
SRV-N-26/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── dashboard.js
│   │   ├── historico.js
│   │   ├── movimentacoes.js
│   │   └── produtos.js
│   ├── index.html
│   ├── produtos.html
│   ├── movimentacoes.html
│   └── historico.html
├── src/
│   ├── database/
│   │   └── conexao.js
│   ├── routes/
│   │   ├── dashboard.js
│   │   ├── movimentacoes.js
│   │   └── produtos.js
│   └── server.js
├── .gitignore
├── package.json
└── package-lock.json
```

### Organização das pastas

- `public/`: contém as páginas HTML, os estilos CSS e os scripts do frontend.
- `public/js/`: scripts responsáveis por carregar dados e interagir com os endpoints da API.
- `src/server.js`: configura e inicia o servidor Express, disponibiliza os arquivos estáticos e registra as rotas.
- `src/routes/`: reúne os endpoints de produtos, movimentações e dashboard.
- `src/database/conexao.js`: abre a conexão SQLite e cria as tabelas e índices necessários.

## ⚙️ Como executar localmente

### Pré-requisitos

- [Node.js 22 ou superior](https://nodejs.org/) — necessário para a versão utilizada do `better-sqlite3`.
- npm, instalado junto com o Node.js.
- Git (opcional, para clonar o repositório).

### 1. Clonar o repositório

```bash
git clone https://github.com/Gabessx/SRV-N-26.git
```

### 2. Entrar na pasta do projeto

```bash
cd SRV-N-26
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o servidor

```bash
npm start
```

O servidor será iniciado na porta definida pelo ambiente ou, localmente, na porta `3000`.

Acesse no navegador:

```text
http://localhost:3000
```

O banco SQLite é criado automaticamente na primeira inicialização, caso ainda não exista.

## 🔌 API — Endpoints

A API utiliza JSON para receber e responder dados. As rotas abaixo são disponibilizadas pelo servidor Express.

### Produtos — `/api/produtos`

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/produtos` | Lista os produtos cadastrados |
| `POST` | `/api/produtos` | Cadastra um produto |
| `PUT` | `/api/produtos/:id` | Atualiza nome e categoria de um produto |
| `DELETE` | `/api/produtos/:id` | Exclui um produto, desde que não tenha movimentações vinculadas |

**Exemplo de cadastro — `POST /api/produtos`:**

```json
{
  "nome": "Teclado",
  "categoria": "Periféricos",
  "quantidade": 10
}
```

### Movimentações — `/api/movimentacoes`

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/movimentacoes` | Lista as movimentações |
| `GET` | `/api/movimentacoes?tipo=entrada` | Filtra por tipo (`entrada` ou `saida`) |
| `GET` | `/api/movimentacoes?data=AAAA-MM-DD` | Filtra por data |
| `POST` | `/api/movimentacoes` | Registra uma entrada ou saída |

Os filtros `tipo` e `data` podem ser utilizados juntos.

**Exemplo de registro — `POST /api/movimentacoes`:**

```json
{
  "produto_id": 1,
  "tipo": "entrada",
  "quantidade": 5,
  "motivo": "Reposição de estoque"
}
```

Para registrar uma saída, utilize `"tipo": "saida"`. O sistema verifica se há quantidade suficiente antes de confirmar a operação.

### Dashboard — `/api/dashboard`

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/dashboard` | Retorna os indicadores e as cinco movimentações mais recentes |

A resposta inclui total de produtos, unidades que entraram e saíram no mês, quantidade de produtos com estoque igual ou inferior a cinco unidades e as movimentações recentes.

### Status — `/api/status`

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/status` | Verifica o funcionamento do servidor e informa o estado da conexão com o banco |

## 🗄️ Banco de dados

O projeto utiliza SQLite com duas tabelas principais:

### `produtos`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | INTEGER | Identificador do produto (chave primária) |
| `nome` | TEXT | Nome do produto |
| `categoria` | TEXT | Categoria do produto |
| `quantidade` | INTEGER | Quantidade disponível em estoque |

### `movimentacoes`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | INTEGER | Identificador da movimentação (chave primária) |
| `produto_id` | INTEGER | Referência ao produto (chave estrangeira) |
| `tipo` | TEXT | Tipo: `entrada` ou `saida` |
| `quantidade` | INTEGER | Quantidade movimentada |
| `motivo` | TEXT | Motivo informado (opcional) |
| `data` | TEXT | Data e hora do registro, preenchida automaticamente |

A relação entre as tabelas é de **um produto para várias movimentações**. A chave estrangeira impede a exclusão de um produto que possua movimentações relacionadas.

O banco e as tabelas são inicializados pelo arquivo `src/database/conexao.js`.

## ☁️ Publicação

A aplicação está configurada para hospedagem no **Render**, conectada ao repositório GitHub.

- **URL pública:** https://srv-n-26-phkh.onrender.com/
- **Comando de instalação:** `npm install`
- **Comando de inicialização:** `npm start`

O Render fornece a variável de ambiente `PORT`; o servidor utiliza essa variável e adota a porta `3000` como alternativa para execução local.

> **Persistência no Render:** o SQLite grava os dados em um arquivo local (`src/database/stockflow.db`). Em ambientes de hospedagem cujo sistema de arquivos é efêmero, os dados podem ser perdidos após reinicializações ou novos deploys. Para manter os dados em produção, configure um disco persistente no serviço e ajuste o caminho do banco para esse disco.

## 🧩 Desafios e aprendizados

Durante o desenvolvimento e a publicação, alguns pontos exigiram atenção:

- **Integração entre frontend e API:** organizar a comunicação das páginas com os endpoints para consultar e atualizar os dados do estoque.
- **Consistência das movimentações:** garantir que a quantidade do produto e o histórico fossem atualizados juntos. Para isso, foi utilizada uma transação do SQLite.
- **Validação de entradas e saídas:** impedir quantidades inválidas e saídas superiores ao estoque disponível.
- **Integridade referencial:** evitar a exclusão de produtos que já possuem movimentações registradas.
- **Configuração do deploy:** ajustar o comando de inicialização do Render. Durante a configuração, um erro de digitação (`nmp` em vez de `npm`) impediu o início do servidor; após a correção, o serviço pôde iniciar corretamente.

Esses pontos contribuíram para o aprendizado sobre desenvolvimento de APIs, persistência de dados, validação, integração entre camadas e publicação de aplicações web.

## 👥 Colaboradores

Projeto desenvolvido em colaboração por:

| Colaborador | GitHub |
|---|---|
| **Lauro Pimentel (LVP)** | [@Lauro-Pimentel](https://github.com/Lauro-Pimentel) |
| **Gabriel (Gabessx)** | [@Gabessx](https://github.com/Gabessx) |

## ©️ Direitos autorais

© 2026 — **Lauro Pimentel (LVP) e Gabriel (Gabessx). Todos os direitos reservados.**

O código-fonte, a estrutura e os materiais originais deste projeto são de autoria de seus colaboradores. A visualização pública do repositório não concede, por si só, autorização para copiar, modificar, redistribuir ou utilizar o projeto, total ou parcialmente, sem autorização prévia dos autores.

As bibliotecas e ferramentas de terceiros utilizadas mantêm suas respectivas licenças e direitos autorais.

---

<div align="center">

**StockFlow** · Controle simples, organizado e eficiente.

Desenvolvido como projeto acadêmico — 2026.

</div>
