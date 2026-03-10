function consumoTotal(consumosDiarios) {
    let total = 0;
    for(let c of consumosDiarios) total += c;
    return total;
}

function verificarLimite(total, limite) {
    return total > limite ? "Exceso de agua" : "Consumo dentro del límite";
}

function mostrarConsumo(consumos, limite) {
    console.log(`Consumo diario: ${consumos.join(", ")}, Total: ${consumoTotal(consumos)} litros`);
    console.log(verificarLimite(consumoTotal(consumos), limite));
}

// Ejemplo real
mostrarConsumo([50, 45, 60, 55, 70], 250);