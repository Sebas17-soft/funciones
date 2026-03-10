let carrito = [];

function agregarAlCarrito(producto, precio) {
    carrito.push({producto, precio});
}

function totalCarrito() {
    let total = 0;
    for(let item of carrito) total += item.precio;
    return total;
}

function puedeComprar(dinero) {
    let total = totalCarrito();
    return total <= dinero ? "Compra exitosa" : `Falta dinero: $${(total - dinero).toFixed(2)}`;
}

// Ejemplo real
agregarAlCarrito("Leche", 5000);
agregarAlCarrito("Pan", 2500);
agregarAlCarrito("Huevos", 7000);
console.log(puedeComprar(14000));