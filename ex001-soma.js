function soma(numero1, numero2){
    return numero1 + numero2;
}

const prompt = require('prompt-sync')();

let n1 = Number(prompt("Digite um numero: "));
let n2 = Number(prompt("Digite outro número: "));

let resultado = soma(n1,n2);

console.log(resultado);