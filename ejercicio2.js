function sumarGastos(gastos) {
    let total = 0;
    for(let g of gastos){
        total += g;
    }
    return total;
}

function verificarPresupuesto(total, presupuesto) {
    return total > presupuesto ? "Se pasó del presupuesto" : "Dentro del presupuesto";
}

function mostrarGasto(gastos, presupuesto) {
    let total = sumarGastos(gastos);
    console.log(`Gastos: ${gastos.join(", ")}, Total: $${total}`);
    console.log(verificarPresupuesto(total, presupuesto));
}

// Ejemplo real
mostrarGasto([12000, 8000, 5000], 25000);