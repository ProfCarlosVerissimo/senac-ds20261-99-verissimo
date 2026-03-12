document.getElementById("loginForm").addEventListener("submit", function(event){

    event.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if(usuario === "admin" && senha === "1234"){
        mensagem.style.color = "green";
        mensagem.textContent = "Login realizado com sucesso!";
    }else{
        mensagem.style.color = "red";
        mensagem.textContent = "Usuário ou senha incorretos!";
    }

});