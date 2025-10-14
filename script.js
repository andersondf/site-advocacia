// Cadastro de Fornecedores
const formFornecedor = document.getElementById('formFornecedor');
const listaFornecedores = document.getElementById('listaFornecedores');

if (formFornecedor) {
    formFornecedor.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = document.getElementById('nomeFornecedor').value;
        const cnpj = document.getElementById('cnpjFornecedor').value;
        const tel = document.getElementById('telFornecedor').value;

        const li = document.createElement('li');
        li.textContent = `${nome} | CNPJ: ${cnpj} | Tel: ${tel}`;
        listaFornecedores.appendChild(li);

        formFornecedor.reset();
    });
}

// Cadastro de Produtos
const formProduto = document.getElementById('formProduto');
const listaProdutos = document.getElementById('listaProdutos');

if (formProduto) {
    formProduto.addEventListener('submit', function (e) {
        e.preventDefault();

        const nome = document.getElementById('nomeProduto').value;
        const qtd = document.getElementById('qtdProduto').value;
        const preco = document.getElementById('precoProduto').value;

        const li = document.createElement('li');
        li.textContent = `${nome} | Quantidade: ${qtd} | Preço: R$ ${preco}`;
        listaProdutos.appendChild(li);

        formProduto.reset();
    });
}
// script.js

// Quando a página terminar de carregar
window.addEventListener("load", function() {
  alert("💬 Sistema de Controle de Estoque carregado com sucesso!");
});
