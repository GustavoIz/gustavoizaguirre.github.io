// ===== FORMULÁRIO =====

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    // Impede envio padrão
    event.preventDefault();

    // Captura dos valores
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // Regex simples para validar email
    const emailValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validação
    if(nome === "" || email === "" || mensagem === ""){

        alert("Preencha todos os campos.");
        return;

    }

    if(!emailValido.test(email)){

        alert("Digite um e-mail válido.");
        return;

    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpar formulário
    form.reset();

});


// ===== TEMA CLARO / ESCURO =====

const themeButton =
    document.getElementById("themeButton");

themeButton.addEventListener("click", function(){

    document.body.classList.toggle("light-theme");

});