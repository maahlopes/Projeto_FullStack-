const formCadastro = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');

formCadastro.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const isAdmin = document.getElementById('isAdmin').checked ? 1 : 0;

    const resposta = await fetch('http://localhost:3000/api/usuarios/cadastrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha, isAdmin })
    });

    if (!resposta.ok) {
        mensagem.textContent = 'Erro ao cadastrar usuário.';
        return;
    }

    mensagem.textContent = 'Cadastrado com sucesso! Indo para o login...';
    setTimeout(() => window.location.href = 'login.html', 1000);
});