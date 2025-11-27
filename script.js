

// para ir p pagina de cadastro
function irCadastro() {
    window.location.href = "cadastro.html";
}

// botao para o cadastro pegando o botao do cadastro
document.querySelectorAll('.btn-cadastro').forEach(btn => {
    btn.addEventListener('click', irCadastro);
});

// valida o emial
function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// validaçao e envbia o email
function salvarCadastro() {
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();

    if (nome === "" || email === "") {
        alert("Preencha nome e email antes de enviar.");
        return;
    }

    if (!validarEmail(email)) {
        alert("Email inválido. Por favor use o formato nome@exemplo.com");
        document.getElementById("email").focus();
        return;
    }

    alert("Cadastro enviado! (simulação)");
}