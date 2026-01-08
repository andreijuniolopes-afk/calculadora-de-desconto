function calcularDesconto(){

//entrada de dados
let valorOriginal = document.getElementById("valor").value;
let desconto = document.getElementById("desconto").value;


//processamento
let valorDesconto = (valorOriginal * desconto) / 100;
let valorFInal = valorOriginal - valorDesconto;

//saida
document.getElementById("resultado").textContent = "valor final " + valorFInal;

}




