
let amigos = [];
let lista;

function limparAmigos() { 
    lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
}

function listarAmigos() {
    limparAmigos();

    for(let contador = 0; contador < amigos.length; contador++) {
        const item = document.createElement('li');  
        item.textContent = amigos[contador];
        lista.appendChild(item);
    }

}

function adicionarAmigo() {
let nome = document.querySelector('input').value;
console.log(nome);

    if (nome == "") {
        alert("Por favor, insira um nome.");
    }
    else {
        amigos.push(nome);
        document.querySelector('input').value = "";
        listarAmigos();
    }
}


function sortearAmigo() {
    if (amigos.length === 0) {
        alert("A lista de amigos está vazia. Adicione amigos antes de sortear.");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoEscolhido = amigos[indiceAleatorio];

    limparAmigos();

    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>Amigo secreto: <strong>${amigoEscolhido}</strong></li>`;

}