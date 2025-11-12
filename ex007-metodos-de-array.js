let numeros = [5, 12, 8, 130, 44];

let valoresMultiplicados = numeros.map((number) => number * 2); // método MAP

let valoresMaiores = numeros.filter(function(elemento){ // método FILTER
   return elemento >=10;
})

let soma = numeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0); // método REDUCE

console.log("a soma é: " + soma);
console.log(valoresMultiplicados);
console.log(valoresMaiores);