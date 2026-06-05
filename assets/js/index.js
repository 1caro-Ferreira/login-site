if (localStorage.getItem("token") == null) {
	alert("Você precisa estar logado para acesar essa página!");
	window.location.href = "./assets/html/signin.html";
}

let userLogado = JSON.parse(localStorage.getItem("userlogado"));

let logado = document.querySelector("#logado");
logado.innerHTML = 'Olá ${userLogado.nome}';

function sair() {
	localStorage.removeItem("token");
	localStorage.removeItem("userLogado");
	window.location.href = "./assets/html/signin.html";
}