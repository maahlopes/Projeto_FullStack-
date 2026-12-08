const formLogin = document.getElementById('formLogin');
const mensagem = document.getElementById('mensagem');

formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();

    if (!email || !senha) {
        mensagem.textContent = 'Preencha todos os campos!';
        return;
    }

    const resposta = await fetch('http://localhost:3000/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    if (!resposta.ok || dados.info) {
        mensagem.textContent = dados.info || 'E-mail ou senha incorretos.';
        return;
    }

    localStorage.setItem('usuario', JSON.stringify(dados));
    window.location.href = 'index.html';
});
