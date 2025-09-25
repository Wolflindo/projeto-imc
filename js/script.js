function calcularIMC(peso, altura) {
    var imc = peso / (altura * altura);
    return imc.toFixed(2);
}
function classificarIMC(imc) {
    var classificacao = [];

    if (imc < 18.5) {
        classificacao[0] = 'Abaixo do peso';
        classificacao[1] = 'red';
    }
    else if (imc <= 24.9) {
        classificacao [0]= 'Peso normal';
        classificacao[1] = '#0A8C1D';
    }
    else if (imc <= 29.9) {
        classificacao [0]= 'Sobrepeso';
        classificacao[1] = '#b87004';
    }
    else {
        classificacao [0]= 'Obesidade';
        classificacao[1] = '#960303';
    }
    //alert('Sua classificação é: ' + classificacao);
    return classificacao;
}

function executarIMC(e){

    //prevenindo o comportamento padrao do form
    e.preventDefault();

    //console.log(e);
    //selecao de DOM(document object model  / HTML)

    const inputPeso = document.getElementById('peso');
    const inputAltura = document.getElementById('altura');
    const respostaIMC = document.getElementById('resposta');

    console.log(inputPeso.value);
    console.log(inputAltura.value);

    let resultadoImc = calcularIMC(inputPeso.value,inputAltura.value);
    let classificacaoIMC = classificarIMC(resultadoImc);

   // console.log(resultadoImc)
  //console.log(classificacaoIMC)

  //escreva um conteudo dentro do Html

  respostaIMC.innerHTML = `<h2>Seu IMC E :${resultadoImc} - ${classificacaoIMC[0]}</h2>`;
  respostaIMC.style.color = classificacaoIMC[1]



}

