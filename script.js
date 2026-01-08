function calcularIMC() {
    const peso = Number(document.getElementById("peso").value);
    const alturaCm = Number(document.getElementById("altura").value);

    if (peso <= 0 || alturaCm <= 0) {
        document.getElementById("resultado").innerText =
            "Digite valores válidos";
        document.getElementById("classificacao").innerText = "";
        return;
    }

    // converte cm → metros
    const altura = alturaCm / 100;

    // cálculo correto do IMC
    const imc = peso / (altura * altura);

    // mostra o valor
    document.getElementById("resultado").innerText =
        "Seu IMC é: " + imc.toFixed(2);

    // classificação
    let textoClassificacao = "";

    if (imc < 18.5) {
        textoClassificacao = "Abaixo do peso";
    } else if (imc < 25) {
        textoClassificacao = "Peso normal";
    } else if (imc < 30) {
        textoClassificacao = "Sobrepeso";
    } else if (imc < 35) {
        textoClassificacao = "Obesidade grau 1";
    } else if (imc < 40) {
        textoClassificacao = "Obesidade grau 2";
    } else {
        textoClassificacao = "Obesidade grau 3";
    }

    // mostra a classificação
    document.getElementById("classificacao").innerText =
        "Classificação: " + textoClassificacao;
}
