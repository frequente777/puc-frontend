const dados = new URLSearchParams(window.location.search)

const nome = dados.get("nome")

const instrumento = dados.get ("instrumento")


document.getElementById("resultadonome").textContent = "Nome: " + nome;

document.getElementById("resultadoinstrumento").textContent = " Instrumento: " + instrumento ;