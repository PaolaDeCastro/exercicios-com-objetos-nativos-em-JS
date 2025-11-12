function calcularMedia(){
    let soma = 0;
    for(let i=0; i<arguments.length; i++){
        soma+= arguments[i];
    }

    let media = soma / arguments.length;

    return media;
}


console.log(calcularMedia(5,10,15));
console.log(calcularMedia(8,7,9));
console.log(calcularMedia(6,10,2));