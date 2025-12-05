function alteraTexto(){
    const texto = document.getElementById('texto');
    texto.textContent = "Alterei o texto uhuhuhuhu"
}
function calcular(){
    const valor1 = document.getElementById('vl1').value;
    const valor2 = document.getElementById('vl2').value;

    let soma = parseInt(valor1) + parseInt(valor2);

    alert(soma);
}
function mostrarMensagem(){
    const nome = document.getElementById('nomeUsuario').value;

    alert("Seja bem-vindo " + nome);
}

