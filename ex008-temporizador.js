let contador = 0;
function olaMundo(){
    console.log("Olá mundo!");
    contador++;
    console.log(contador);
}


let intervalo = setInterval(olaMundo, 2000);


setTimeout(() =>{
    clearInterval(intervalo);
    console.log("Parou!");
}, 10000);