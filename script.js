const botao = document.getElementById("botao-interacao");
const mensagem = document.getElementById("mensagem-resposta");

botao.addEventListener("click", function() {
    mensagem.textContent = "Interação funcionando! Projeto pronto para o GitHub Pages.";
});
