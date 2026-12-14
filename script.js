const tela1 = document.getElementById("tela-1");
const tela2 = document.getElementById("tela-2");
const btnAvancar = document.getElementById("btn-avancar");
const btnVoltar = document.getElementById("btn-voltar");

btnAvancar.addEventListener("click", function() {
    tela1.classList.add("escondido");
    tela2.classList.remove("escondido");
});

btnVoltar.addEventListener("click", function() {
    tela2.classList.add("escondido");
    tela1.classList.remove("escondido");
});
