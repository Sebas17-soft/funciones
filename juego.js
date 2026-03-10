const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function eleccionComputadora(){
    let opciones = ["piedra","papel","tijera"];
    let numero = Math.floor(Math.random()*3);
    return opciones[numero];
}

function mostrarElecciones(jugador, computadora){
    console.log("Jugador:", jugador);
    console.log("Computadora:", computadora);
}

function determinarGanador(jugador, computadora){
    if(jugador === computadora){
        return "Empate";
    }

    if(
        (jugador === "piedra" && computadora === "tijera") ||
        (jugador === "papel" && computadora === "piedra") ||
        (jugador === "tijera" && computadora === "papel")
    ){
        return "Ganaste";
    }

    return "Perdiste";
}

function jugar(jugador){
    let computadora = eleccionComputadora();
    mostrarElecciones(jugador, computadora);
    console.log(determinarGanador(jugador, computadora));
}

function iniciarJuego(){
    console.log("🎮 Juego: Piedra, Papel o Tijera");

    rl.question("Elige piedra, papel o tijera: ", function(respuesta){

        let jugador = respuesta.toLowerCase();

        if(jugador !== "piedra" && jugador !== "papel" && jugador !== "tijera"){
            console.log("Opción inválida");
        }else{
            jugar(jugador);
        }

        rl.close();
    });
}

iniciarJuego();