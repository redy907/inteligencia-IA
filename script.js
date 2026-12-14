const botao = document.getElementById("botao-interacao");
const mensagem = document.getElementById("mensagem-resposta");

botao.addEventListener("click", function() {
    mensagem.textContent = "Interação funcionando! Projeto pronto para o GitHub Pages.";
});
const botao = document.getElementById("botao-interacao");

botao.addEventListener("click", function() {
    // Redireciona o usuário para a segunda página
    window.location.href = "pagina2.html";
});
