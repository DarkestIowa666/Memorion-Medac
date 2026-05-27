let juegoMemorion;
// Programa orientado a objetos, clase memorión
class Memorion {
    
    //Método para construir la base del juego
    constructor() {
        this.jugadores2 = false;
        this.textoTurno = document.getElementById("turno");
        this.textopuntuacionj1 = document.getElementById("puntuacion1");
        this.textopuntuacionj2 = document.getElementById("puntuacion2");
        this.puedeJugar = false;   //Controla si el usuario puede hacer acciones
        this.carta1 = null;         //Guarda la primera carta desvelada
        this.carta2 = null;         //Guarda la segunda
        this.imagenesDisponibles = [1, 2, 3, 4, 5, 6, 7, 8]; //Guarda información de las imágenes
        this.orderForThisRound = [];            //Almacena el orden de la ronda
        this.cartas = Array.from( document.querySelectorAll(".board-game figure") ); // ?
        this.parejasMaximas = this.imagenesDisponibles.length;      //Establece cuantas parejas como máximo hay
        
        this.comenzarJuego();
    }

    //Método que arranca el juego
    comenzarJuego() {
        this.puntuacionj1 = 0;
        this.puntuacionj2 = 0;
        this.textopuntuacionj1.textContent = this.puntuacionj1;
        this.textopuntuacionj2.textContent = this.puntuacionj2;
        this.parejasEncontradas = 0;
        if (this.jugadores2){
            this.turno = Math.floor(Math.random() * 2) + 1;
            this.textoTurno.textContent = this.turno;
        }
        else{
            this.turno = 1;
            this.textoTurno.textContent = this.turno;
        }
        this.reordenar();
        this.ponerImagenes();
        this.desvelarCartas();
    }

    cambiarTurno(){
        if (this.turno == 1){
            this.turno = 2;
        }
        else{
            this.turno = 1;
        }
        this.textoTurno.textContent = this.turno;
    }
    reset(){
        this.carta1 = null;
        this.carta2 = null;
        this.puntuacionj1 = 0;
        this.puntuacionj2 = 0;
        this.comenzarJuego();
    }
    cambiar2J() {
        var textobotonmodo = document.getElementById("modo");
        if (!this.jugadores2){
            if(this.parejasEncontradas==this.parejasMaximas){
                var activable = false;
            }
            else{
                var activable = true;
            }
        }
        else{
            if(this.parejasMaximas == this.puntuacionj1 + this.puntuacionj2){
                var activable = false;
                
            }
            else{
                var activable = true;
            }
        }
        if (activable == true && this.puedeJugar == true){
            if (this.jugadores2 == false){
                this.jugadores2 = true;
                textobotonmodo.textContent = "Modo 1 Jugador";
            }
            else{
                this.jugadores2 = false;
                textobotonmodo.textContent = "Modo 2 Jugador";
            }
            this.reset();
        }
    }

    //Método que baraja las cartas
    reordenar() {
        this.orderForThisRound = this.imagenesDisponibles.concat(this.imagenesDisponibles);
        this.orderForThisRound.sort( () => Math.random() - 0.5 );
    }

    //Une una imagen a una carta por los indices
    ponerImagenes() {
        for (const indice in this.cartas) {
            const carta = this.cartas[indice];
            const imagen = this.orderForThisRound[indice];
            const etiquetaImagen = carta.children[1].children[0];
            carta.dataset.image = imagen;
            etiquetaImagen.src = `./imagenes/memo${imagen}.png`;

        }

    }

    //Sirve para el descubrimiento de cartas bocabajo al principio de la partida
    //Después de X segundos, se llama a ocultarCartas que las ocultará todas.
    desvelarCartas() {
        this.cartas.forEach(carta => carta.classList.add("descubierta"));
        setTimeout(() => {
            this.ocultarCartas();
        }, 3000);

    }

    //Sirve para voltear las cartas que están descubiertas Y ocultarlas al principio del juego
    ocultarCartas() {
        this.cartas.forEach(carta => carta.classList.remove("descubierta"));
        this.agregarEvClick();
        this.puedeJugar = true;
    }

    //Sirve para agregar el evento que escucha el click
    agregarEvClick() {
        this.cartas.forEach(_this => _this.addEventListener("click", this.girarCarta.bind(this)));
    }

    //Sirve para para remover el evento que escucha el click en las cartas
    removerEvClick() {
        this.cartas.forEach(_this => _this.removeEventListener("click", this.girarCarta));
    }

    //Sirve para la acción del jugador que querrá desvelar una carta en concreta. Después se comprueba
    //si hacen parejita
    girarCarta(carta) {
        const cartaClicada = carta.target;
        if (this.puedeJugar && !cartaClicada.classList.contains("descubierta")) {
            cartaClicada.classList.add("descubierta");
            document.getElementById("sonido-descubrir").currentTime = 0;
            document.getElementById("sonido-descubrir").play();
            this.comprobarParejas( cartaClicada.dataset.image );
        }

    }

    //Comprueba que las cartas desveladas son pareja cuando hay 2. En caso de ser así también se llama a 
    //la función que sirve para comprobar si se ha ganado la partida. 
    //En caso contrario se llamará al método que esconde las cartas desveladas
    comprobarParejas(imagen) {
        if (!this.carta1) 
            this.carta1 = imagen;
        else 
            this.carta2 = imagen;

        if (this.carta1 && this.carta2) {
            if (this.carta1 == this.carta2) {
                if(!this.jugadores2){
                    this.puedeJugar = false;
                    this.puntuacionj1++;
                    this.textopuntuacionj1.textContent = this.puntuacionj1;
                    
                }
                else{ 
                    if(this.turno == 1){
                        this.puntuacionj1++;
                        this.textopuntuacionj1.textContent = this.puntuacionj1;
                    }
                    else{
                        this.puntuacionj2++;
                        this.textopuntuacionj2.textContent = this.puntuacionj2;
                    }
                }
                setTimeout(this.comprobarganador.bind(this), 300);
                document.getElementById("sonido-correcto").currentTime = 0;
                document.getElementById("sonido-correcto").play();    
                
            }
            else {
                this.puedeJugar = false;
                if(!this.jugadores2){
                    this.puntuacionj1 = this.puntuacionj1 - 0.5;
                    this.textopuntuacionj1.textContent = this.puntuacionj1;
                }
                setTimeout(this.resetearCartasDescubiertas.bind(this), 400);
                document.getElementById("sonido-incorrecto").currentTime = 0;
                document.getElementById("sonido-incorrecto").play();
                
            }

        }

    }

    //Método que esconde las cartas desveladas por el jugador (las 2 que seleccione)
    resetearCartasDescubiertas() {
        const primera = document.querySelector(`.board-game figure.descubierta[data-image='${this.carta1}']`);
        const segunda = document.querySelector(`.board-game figure.descubierta[data-image='${this.carta2}']`);
        primera.classList.remove("descubierta");
        segunda.classList.remove("descubierta");
        this.carta1 = null;
        this.carta2 = null;
        if (this.jugadores2){
            this.cambiarTurno();
        }
        this.puedeJugar = true;
    }

    //Método que comprueba si ya hay un ganador, si existe, se crea un nuevo juego
    comprobarganador() {
        this.parejasEncontradas++;
        this.carta1 = null;
        this.carta2 = null;
        this.puedeJugar = true;

        if (!this.jugadores2){
            if (this.parejasMaximas == this.parejasEncontradas) {
                this.puedeJugar = false;
                document.getElementById("sonido-victoria").currentTime = 0;
                document.getElementById("sonido-victoria").play();
                setTimeout(function() {
                    alert("¡Ganaste!");
                    this.nuevoJuego();
                }.bind(this), 2000);
                
            }
        }    
        else{
            if (this.puntuacionj1 + this.puntuacionj2 == this.parejasMaximas){
                this.puedeJugar = false;
                document.getElementById("sonido-victoria").currentTime = 0;
                document.getElementById("sonido-victoria").play();
                if (this.puntuacionj1 > this.puntuacionj2){
                    setTimeout(function() {
                        alert("¡Gana el jugador 1!");
                        this.nuevoJuego();
                    }.bind(this), 2000);
                }
                else if(this.puntuacionj2 > this.puntuacionj1){
                    setTimeout(function() {
                        alert("¡Gana el jugador 2!");
                        this.nuevoJuego();
                    }.bind(this), 2000);
                }
                else{
                    setTimeout(function() {
                        alert("¡Empate!");
                        this.nuevoJuego();
                    }.bind(this), 2000);
                }
            }
        }
    }


    //Método que sirve para crear un nuevo juego
    nuevoJuego() {
        this.removerEvClick();
        this.cartas.forEach(carta => carta.classList.remove("descubierta"));
        setTimeout(this.comenzarJuego.bind(this), 1000);

    }

    
}

// Añade un evento a la clase anterior
document.addEventListener("DOMContentLoaded", () => {
    juegoMemorion = new Memorion();
});

const botonModo = document.getElementById("modo");

botonModo.addEventListener("click", function() {
  juegoMemorion.cambiar2J();
});

const botonreset = document.getElementById("reset");

botonreset.addEventListener("click", function() {
    juegoMemorion.reset();
});

