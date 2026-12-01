// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Marguerita",
        descricao: "Mussarela, tomate fatiado e manjericão por cima.",
        preco: 42.0,
        imagem: "img/margherita.svg",
    },
    {
        id: 2,
        nome: "Calabresa",
        descricao: "Calabresa com bastante cebola, do jeito que todo mundo gosta.",
        preco: 44.0,
        imagem: "img/calabresa.svg",
    },
    {
        id: 3,
        nome: "Portuguesa",
        descricao: "Presunto, ovo, ervilha e cebola. Tem de tudo um pouco.",
        preco: 48.0,
        imagem: "img/portuguesa.svg",
    },
    {
        id: 4,
        nome: "Quatro Queijos",
        descricao: "Para quem ama queijo: são quatro tipos derretidos.",
        preco: 52.0,
        imagem: "img/quatro-queijos.svg",
    },
    {
        id: 5,
        nome: "Frango com Catupiry",
        descricao: "Frango desfiado com catupiry de sobra.",
        preco: 50.0,
        imagem: "img/frango.svg",
    },
    {
        id: 6,
        nome: "Brigadeiro",
        descricao: "Pizza doce de brigadeiro com granulado, pra fechar a noite.",
        preco: 54.0,
        imagem: "img/chocolate.svg",
    },
    {
        id: 7,
        nome: "Guaraná 2L",
        descricao: "Garrafa de 2 litros, bem gelada.",
        preco: 12.0,
        imagem: "img/refrigerante.svg",
    },
    {
        id: 8,
        nome: "Suco de Laranja",
        descricao: "Suco de laranja feito na hora.",
        preco: 9.0,
        imagem: "img/suco.svg",
    },
];

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover =
    document.getElementById("btn-remover") ||
    document.querySelector("#modalProduto .modal-footer .btn-outline-danger");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-pizza h-100" onclick="abrirModal(${produto.id})">
                

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.descricao}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR VALOR TOTAL
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

// FINALIZAR PEDIDO
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    carrinho = [];
    atualizarCarrinho();
});

// SALVAR CARRINHO NO NAVEGADOR
async function salvarCarrinho() {
    await fetch("/api/carrinho", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(carrinho)
    })
}

// CARREGAR CARRINHO SALVO
async function carregarCarrinho() {
    try {
        const resposta = await fetch("/api/carrinho")
        carrinho = await resposta.json()
        avisoStorage.textContent = "Salvando no SQLite (massa-e-fogo.db)"
    } catch (erro) {
        console.error("Erro ao carregar o carrinho", erro)
    }
}

carregarCarrinho().then(renderizarCarrinho)
renderizarProdutos();
