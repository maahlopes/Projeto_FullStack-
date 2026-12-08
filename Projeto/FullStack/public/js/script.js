const API_URL = 'http://localhost:3000/api/produtos';

const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProdutos = document.getElementById('listaProdutos');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const btnAtualizar = document.getElementById('btnAtualizar');

function mostrarMensagem(texto, tipo = 'sucesso') {
    if (!mensagem) return;
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

function limparFormulario() {
    if (formProduto) formProduto.reset();
    if (produtoId) produtoId.value = '';
    if (tituloFormulario) tituloFormulario.textContent = 'Novo produto';
    if (btnSalvar) btnSalvar.textContent = 'Cadastrar produto';
    if (btnCancelar) btnCancelar.hidden = true;
}

async function listarProdutos() {
    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error('Nao foi possivel consultar os produtos.');

        const produtos = await resposta.json();
        if (!listaProdutos) return;
        listaProdutos.innerHTML = '';

        if (produtos.length === 0) {
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');
            coluna.colSpan = 5;
            coluna.textContent = 'Nenhum produto cadastrado.';
            linha.appendChild(coluna);
            listaProdutos.appendChild(linha);
            return;
        }

        produtos.forEach((produto) => {
            const linha = document.createElement('tr');

            [produto.id, produto.nome, produto.descricao || '-', formatarPreco(produto.preco)]
                .forEach((valor) => {
                    const coluna = document.createElement('td');
                    coluna.textContent = valor;
                    linha.appendChild(coluna);
                });

            const colunaAcoes = document.createElement('td');
            const grupoBotoes = document.createElement('div');
            grupoBotoes.className = 'acoes';

            const botaoEditar = document.createElement('button');
            botaoEditar.textContent = 'Editar';
            botaoEditar.type = 'button';
            botaoEditar.addEventListener('click', () => prepararEdicao(produto));

            const botaoExcluir = document.createElement('button');
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.type = 'button';
            botaoExcluir.className = 'excluir';
            botaoExcluir.addEventListener('click', () => excluirProduto(produto.id));

            grupoBotoes.append(botaoEditar, botaoExcluir);
            colunaAcoes.appendChild(grupoBotoes);
            linha.appendChild(colunaAcoes);

            listaProdutos.appendChild(linha);
        });
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

async function excluirProduto(id) {
    const confirmou = window.confirm('Deseja realmente excluir este produto?');
    if (!confirmou) return;
    
    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();
        if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao excluir produto.');

        mostrarMensagem(resultado.mensagem || 'Produto excluido com sucesso!');
        await listarProdutos();
    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

if (formProduto) {
    formProduto.addEventListener('submit', async (evento) => {
        evento.preventDefault();

        const dadosProduto = {
            nome: nome.value.trim(),
            descricao: descricao.value.trim(),
            preco: Number(preco.value)
        };

        // Variavel que estava faltando!
        const estaEditando = Boolean(produtoId && produtoId.value);
        const url = estaEditando ? `${API_URL}/${produtoId.value}` : API_URL;
        const metodo = estaEditando ? 'PUT' : 'POST';

        try {
            const resposta = await fetch(url, {
                method: metodo,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosProduto)
            });

            const resultado = await resposta.json();
            if (!resposta.ok) throw new Error(resultado.mensagem || 'Erro ao salvar produto.');

            mostrarMensagem(resultado.mensagem);
            limparFormulario(); 
            await listarProdutos();
        } catch (erro) {
            mostrarMensagem(erro.message, 'erro');
        }
    });
}

function prepararEdicao(produto) {
    if (produtoId) produtoId.value = produto.id;
    if (nome) nome.value = produto.nome;
    if (descricao) descricao.value = produto.descricao || '';
    if (preco) preco.value = Number(produto.preco).toFixed(2);
    if (tituloFormulario) tituloFormulario.textContent = 'Editar produto';
    if (btnSalvar) btnSalvar.textContent = 'Salvar alterações';
    if (btnCancelar) btnCancelar.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (btnCancelar) {
    btnCancelar.addEventListener('click', limparFormulario); 
}

if (btnAtualizar) {
    btnAtualizar.addEventListener('click', listarProdutos);
}

listarProdutos();
