function costoPorViaje(tipoTransporte) {
    return tipoTransporte === "bus" ? 2500 : tipoTransporte === "metro" ? 3000 : 0;
}

function costoSemanal(viajes, tipoTransporte) {
    return viajes * costoPorViaje(tipoTransporte);
}

function mostrarCosto(viajes, tipoTransporte) {
    console.log(`Viajes: ${viajes}, Transporte: ${tipoTransporte}, Total semanal: $${costoSemanal(viajes, tipoTransporte)}`);
}

// Ejemplo real
mostrarCosto(10, "bus");
mostrarCosto(15, "metro");