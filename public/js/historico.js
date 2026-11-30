// © 2026 | Todos os direitos reservados — LVP (@Lauro-Pimentel) e Gabessx (@Gabessx).

const API = "/api";

const tabelaHistorico = document.getElementById("lista-historico");

const filtroTipo = document.getElementById("filtro-tipo");
const filtroData = document.getElementById("filtro-data");

const botaoFiltrar = document.getElementById("filtrar");
const botaoLimpar = document.getElementById("limpar-filtros");

const escaparHTML = (valor) => {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
};

// Converte a data para o formato brasileiro.
function formatarData(data) {
    if (!data) return "-";

    const [ano, mes, dia] = data.slice(0, 10).split("-");

    return `${dia}/${mes}/${ano}`;
}

// Busca as movimentações no servidor.
async function carregarHistorico() {
    try {
        const parametros = new URLSearchParams();

        if (filtroTipo.value) {
            parametros.append("tipo", filtroTipo.value);
        }

        if (filtroData.value) {
            parametros.append("data", filtroData.value);
        }

        const resposta = await fetch(
            `${API}/movimentacoes?${parametros.toString()}`
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o histórico.");
        }

        const movimentacoes = await resposta.json();

        renderizarHistorico(movimentacoes);

    } catch (erro) {
        console.error(erro);

        tabelaHistorico.innerHTML = `
            <tr>
                <td colspan="5">Erro ao carregar o histórico.</td>
            </tr>
        `;
    }
}

// Exibe os registros na tabela.
function renderizarHistorico(movimentacoes) {
    if (movimentacoes.length === 0) {
        tabelaHistorico.innerHTML = `
            <tr>
                <td colspan="5">Nenhuma movimentação encontrada.</td>
            </tr>
        `;
        return;
    }

    tabelaHistorico.innerHTML = movimentacoes.map(movimento => {
        const entrada = movimento.tipo === "entrada";

        return `
            <tr>
                <td>${formatarData(movimento.data)}</td>

                <td>
                    <span class="pill ${entrada ? "pill-entry" : "pill-exit"}">
                        ${entrada ? "Entrada" : "Saída"}
                    </span>
                </td>

                <td class="product-name">
                    ${escaparHTML(movimento.produto_nome)}
                </td>

                <td class="${entrada ? "amount-positive" : "amount-negative"}">
                    ${entrada ? "+" : "-"}${movimento.quantidade}
                </td>

                <td>
                    ${escaparHTML(movimento.motivo || "Não informado")}
                </td>
            </tr>
        `;
    }).join("");
}

// Aplica os filtros selecionados.
botaoFiltrar.addEventListener("click", carregarHistorico);

// Limpa os filtros e carrega todos os registros.
botaoLimpar.addEventListener("click", () => {
    filtroTipo.value = "";
    filtroData.value = "";

    carregarHistorico();
});

carregarHistorico();