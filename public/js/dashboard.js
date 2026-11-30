// © 2026 | Todos os direitos reservados — LVP (@Lauro-Pimentel) e Gabessx (@Gabessx).

const API = "/api";

const formatarData = (data) => {
    if (!data) return "-";

    // Evita que a data seja deslocada por causa do fuso horário.
    const [ano, mes, dia] = data.slice(0, 10).split("-");
    return `${dia}/${mes}/${ano}`;
};

const escaparHTML = (valor) => {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
};

async function carregarDashboard() {
    try {
        const resposta = await fetch(`${API}/dashboard`);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o dashboard.");
        }

        const dados = await resposta.json();

        document.getElementById("total-produtos").textContent =
            dados.totalProdutos ?? 0;

        document.getElementById("total-entradas").textContent =
            dados.entradasMes ?? 0;

        document.getElementById("total-saidas").textContent =
            dados.saidasMes ?? 0;

        document.getElementById("estoque-baixo").textContent =
            dados.estoqueBaixo ?? 0;

        carregarUltimasMovimentacoes(dados.ultimasMovimentacoes ?? []);

    } catch (erro) {
        console.error("Erro no dashboard:", erro);

        document.getElementById("ultimas-movimentacoes").innerHTML = `
            <tr>
                <td colspan="4">Não foi possível carregar os dados.</td>
            </tr>
        `;
    }
}

function carregarUltimasMovimentacoes(movimentacoes) {
    const tabela = document.getElementById("ultimas-movimentacoes");

    if (movimentacoes.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="4">Nenhuma movimentação registrada.</td>
            </tr>
        `;
        return;
    }

    tabela.innerHTML = movimentacoes.map(movimento => {
        const entrada = movimento.tipo === "entrada";

        return `
            <tr>
                <td>${formatarData(movimento.data)}</td>

                <td>
                    <span class="pill ${entrada ? "pill-entry" : "pill-exit"}">
                        ${entrada ? "Entrada" : "Saída"}
                    </span>
                </td>

                <td>${escaparHTML(movimento.produto_nome)}</td>

                <td class="${entrada ? "amount-positive" : "amount-negative"}">
                    ${entrada ? "+" : "-"}${movimento.quantidade}
                </td>
            </tr>
        `;
    }).join("");
}

carregarDashboard();