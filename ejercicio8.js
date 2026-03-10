function horasMateria(materia){
    switch(materia){
        case "matematicas": return 2;
        case "ingles": return 1;
        case "programacion": return 3;
        default: return 1;
    }
}

function calcularHoras(materias){
    let total = 0;
    for(let m of materias){
        total += horasMateria(m);
    }
    return total;
}

function verificarCarga(total){
    return total > 5 ? "Mucho estudio hoy" : "Carga normal";
}

function mostrarMaterias(materias){
    for(let m of materias){
        console.log("Materia:",m);
    }
}

function planEstudio(materias){
    mostrarMaterias(materias);
    let total = calcularHoras(materias);
    console.log("Horas totales:",total);
    console.log(verificarCarga(total));
}

planEstudio(["matematicas","ingles","programacion"]);