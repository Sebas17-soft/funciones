function actividadPorHora(hora) {
    switch(hora){
        case 7: return "Desayuno";
        case 8: return "Clase o trabajo";
        case 12: return "Almuerzo";
        case 15: return "Estudio o trabajo";
        case 19: return "Cena";
        case 21: return "Tiempo libre";
        default: return "Descanso";
    }
}

function mostrarHorario() {
    for(let h = 6; h <= 22; h++){
        console.log(`${h}:00 -> ${actividadPorHora(h)}`);
    }
}

mostrarHorario();