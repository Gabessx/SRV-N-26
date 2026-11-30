// © 2026 | Todos os direitos reservados — LVP (@Lauro-Pimentel) e Gabessx (@Gabessx).

const API = "/api";

const formulario = document.getElementById("form-movimentacao");
const seletorProduto = document.getElementById("produto");
const campoQuantidade = document.getElementById("quantidade");
const campoMotivo = document.getElementById("motivo");

const botaoEntrada = document.getElementById("tipo-entrada");
const botaoSaida = document.getElementById("tipo-saida");

let tipoMovimentacao = "entrada";

// Carrega os produtos cadastrados no seletor.
async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API}/produtos`);

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar os produtos.");
        }

        const produtos = await resposta.json();

        seletorProduto.innerHTML = `
            <option value="">Selecione um produto</option>
        `;

        produtos.forEach(produto => {
            const opcao = document.createElement("option");

            opcao.value = produto.id;
            opcao.textContent = `${produto.nome} — Estoque: ${produto.quantidade}`;

            seletorProduto.appendChild(opcao);
        });

        if (produtos.length === 0) {
            seletorProduto.innerHTML = `
                <option value="">Cadastre um produto primeiro</option>
            `;
        }

    } catch (erro) {
        console.error(erro);

        seletorProduto.innerHTML = `
            <option value="">Erro ao carregar produtos</option>
        `;
    }
}

// Define o tipo da movimentação.
function selecionarTipo(tipo) {
    tipoMovimentacao = tipo;

    botaoEntrada.classList.toggle("selecionado", tipo === "entrada");
    botaoSaida.classList.toggle("selecionado", tipo === "saida");
}

botaoEntrada.addEventListener("click", () => {
    selecionarTipo("entrada");
});

botaoSaida.addEventListener("click", () => {
    selecionarTipo("saida");
});

// Envia a movimentação ao servidor.
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const produtoId = Number(seletorProduto.value);
    const quantidade = Number(campoQuantidade.value);
    const motivo = campoMotivo.value.trim();

    if (!produtoId) {
        alert("Selecione um produto.");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade válida.");
        return;
    }

    const dados = {
        produto_id: produtoId,
        tipo: tipoMovimentacao,
        quantidade,
        motivo
    };

    try {
        const resposta = await fetch(`${API}/movimentacoes`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json().catch(() => ({}));

        if (!resposta.ok) {
            throw new Error(
                resultado.erro ||
                resultado.mensagem ||
                "Não foi possível registrar a movimentação."
            );
        }

        alert(
            tipoMovimentacao === "entrada"
                ? "Entrada registrada com sucesso!"
                : "Saída registrada com sucesso!"
        );

        formulario.reset();

        await carregarProdutos();

    } catch (erro) {
        alert(erro.message);
    }
});

selecionarTipo("entrada");
carregarProdutos();