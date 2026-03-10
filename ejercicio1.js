function calcularTotal(precio, cantidad){
    return precio * cantidad;
}

function aplicarDescuento(total){
    return total > 100 ? total * 0.9 : total;
}

function mostrarResultado(total){
    console.log("Total a pagar:", total);
}

let precio = 30;
let cantidad = 4;

let total = calcularTotal(precio, cantidad);
let totalFinal = aplicarDescuento(total);
mostrarResultado(totalFinal);