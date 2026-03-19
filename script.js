const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagemTexto").value;

    if(nome === "" || email === "" || mensagem === ""){
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if(!email.includes("@") || !email.includes(".")){
        alert("Digite um email válido.");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});