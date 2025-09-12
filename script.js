//2
function soma () {
    let number1 = parseFloat(document.getElementById('number1').value);
    let number2 = parseFloat(document.getElementById('number2').value);
    let resultado = number1 + number2
    document.getElementById('resultado').innerHTML = `Resultado: ${resultado}`
}

//3
function media () {
    let nota1 = parseFloat(document.getElementById('nota1').value);
    let nota2 = parseFloat(document.getElementById('nota2').value);
    let nota3 = parseFloat(document.getElementById('nota3').value);
    let nota4 = parseFloat(document.getElementById('nota4').value);
    let mediaFinal = (nota1 + nota2 + nota3 + nota4) / 4
    let status
    if (mediaFinal > 7){
        status = "Aprovado"
    } else {
        status = "Reprovado"
    }
    document.getElementById('status').innerHTML = `Status: ${status}`
}

//5
function tabuada () {
    let numberT = parseFloat(document.getElementById('numberT').value);
    let tabuadaResult = `${numberT} x 0 = ${0 * numberT}; ${numberT} x 1 = ${1 * numberT}; ${numberT} x 2 = ${2 * numberT}; ${numberT} x 3 = ${3 * numberT}; ${numberT} x 4 = ${4 * numberT}; ${numberT} x 5 = ${5 * numberT}; ${numberT} x 6 = ${6 * numberT}; ${numberT} x 7 = ${7 * numberT}; ${numberT} x 8 = ${8 * numberT}; ${numberT} x 9 = ${9 * numberT}; ${numberT} x 10 = ${10 * numberT}`;
    document.getElementById('tabuadaResult').innerHTML = `Tabuada: ${tabuadaResult}`
}

//6
let array = [];

function maiorValor() {
    console.log(array);
    let input = document.querySelector("#input");
    if (input.value != "") {
        if (input.value == -1) {
            array = array.sort().reverse();
            document.querySelector("#saida").innerHTML = array[0];
        } else {
            array.push(parseInt(input.value));
            input.value = "";
        }
    }
}