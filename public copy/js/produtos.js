// © 2026 | Todos os direitos reservados — LVP (@Lauro-Pimentel) e Gabessx (@Gabessx).

const API = "/api";

const tabelaProdutos = document.getElementById("lista-produtos");
const campoBusca = document.getElementById("buscar-produto");

const modal = document.getElementById("modal-produto");
const formulario = document.getElementById("form-produto");

const campoNome = document.getElementById("nome-produto");
const campoCategoria = document.getElementById("categoria-produto");
const campoQuantidade = document.getElementById("quantidade-produto");

let produtos = [];

const escaparHTML = (valor) => {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
};

async function requisicao(url, opcoes = {}) {
    const resposta = await fetch(url, {
        ...opcoes,
        headers: {
            "Content-Type": "application/json",
            ...opcoes.headers
        }
    });

    const dados = await resposta.json().catch(() => ({}));

    if (!resposta.ok) {
        throw new Error(dados.erro || dados.mensagem || "Ocorreu um erro na operação.");
    }

    return dados;
}

async function carregarProdutos() {
    try {
        produtos = await requisicao(`${API}/produtos`);
        renderizarProdutos(produtos);
    } catch (erro) {
        console.error(erro);

        tabelaProdutos.innerHTML = `
            <tr>
                <td colspan="5">Não foi possível carregar os produtos.</td>
            </tr>
        `;
    }
}

function renderizarProdutos(lista) {
    if (lista.length === 0) {
        tabelaProdutos.innerHTML = `
            <tr>
                <td colspan="5">Nenhum produto encontrado.</td>
            </tr>
        `;
        return;
    }

    tabelaProdutos.innerHTML = lista.map(produto => `
        <tr>
            <td class="product-id">
                ${String(produto.id).padStart(3, "0")}
            </td>

            <td class="product-name">
                ${escaparHTML(produto.nome)}
            </td>

            <td>${escaparHTML(produto.categoria)}</td>

            <td>${produto.quantidade}</td>

            <td>
                <button
                    type="button"
                    class="action action-edit"
                    title="Editar"
                    data-acao="editar"
                    data-id="${produto.id}"
                >
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button
                    type="button"
                    class="action action-delete"
                    title="Excluir"
                    data-acao="excluir"
                    data-id="${produto.id}"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");
}

// Abre o formulário para cadastrar um novo produto.
document.getElementById("novo-produto").addEventListener("click", () => {
    formulario.reset();

    delete formulario.dataset.id;

    document.getElementById("titulo-modal").textContent = "Novo produto";

    campoQuantidade.disabled = false;
    campoQuantidade.value = "";

    modal.showModal();
});

// Fecha o formulário.
document.getElementById("cancelar-produto").addEventListener("click", () => {
    modal.close();
});

// Cadastra ou atualiza um produto.
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const id = formulario.dataset.id;

    const dados = {
        nome: campoNome.value.trim(),
        categoria: campoCategoria.value.trim()
    };

    if (!dados.nome || !dados.categoria) {
        alert("Preencha todos os campos obrigatórios.");
        return;
    }

    if (!id) {
        dados.quantidade = Number(campoQuantidade.value);

        if (!Number.isInteger(dados.quantidade) || dados.quantidade < 0) {
            alert("Informe uma quantidade inicial válida.");
            return;
        }
    }

    try {
        if (id) {
            await requisicao(`${API}/produtos/${id}`, {
                method: "PUT",
                body: JSON.stringify(dados)
            });

            alert("Produto atualizado com sucesso.");
        } else {
            await requisicao(`${API}/produtos`, {
                method: "POST",
                body: JSON.stringify(dados)
            });

            alert("Produto cadastrado com sucesso.");
        }

        modal.close();
        formulario.reset();

        await carregarProdutos();

    } catch (erro) {
        alert(erro.message);
    }
});

// Identifica se o usuário clicou em editar ou excluir.
tabelaProdutos.addEventListener("click", async (evento) => {
    const botao = evento.target.closest("button[data-acao]");

    if (!botao) return;

    const id = Number(botao.dataset.id);
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    if (botao.dataset.acao === "editar") {
        formulario.reset();

        formulario.dataset.id = produto.id;

        document.getElementById("titulo-modal").textContent = "Editar produto";

        campoNome.value = produto.nome;
        campoCategoria.value = produto.categoria;

        // O estoque é alterado somente pela tela de movimentações.
        campoQuantidade.value = produto.quantidade;
        campoQuantidade.disabled = true;

        modal.showModal();
    }

    if (botao.dataset.acao === "excluir") {
        const confirmar = confirm(
            `Deseja realmente excluir o produto "${produto.nome}"?`
        );

        if (!confirmar) return;

        try {
            await requisicao(`${API}/produtos/${id}`, {
                method: "DELETE"
            });

            alert("Produto excluído com sucesso.");
            await carregarProdutos();

        } catch (erro) {
            alert(erro.message);
        }
    }
});

// Pesquisa os produtos pelo nome.
campoBusca.addEventListener("input", () => {
    const pesquisa = campoBusca.value.toLowerCase().trim();

    const resultado = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa)
    );

    renderizarProdutos(resultado);
});

carregarProdutos();