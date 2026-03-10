function productosPorDia(dia) {
    switch(dia.toLowerCase()) {
        case "lunes": return 2;
        case "martes": return 3;
        case "miércoles": return 2;
        case "jueves": return 4;
        case "viernes": return 3;
        case "sábado": return 5;
        case "domingo": return 1;
        default: return 0;
    }
}

function totalSemana() {
    let dias = ["lunes","martes","miércoles","jueves","viernes","sábado","domingo"];
    let total = 0;
    for(let d of dias) total += productosPorDia(d);
    return total;
}

function mostrarPlan() {
    console.log(`Productos a comprar esta semana: ${totalSemana()}`);
}

mostrarPlan();