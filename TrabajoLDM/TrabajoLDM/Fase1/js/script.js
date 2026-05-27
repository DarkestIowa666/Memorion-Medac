
// Programa orientado a objetos, clase memorión
class Memorion {
    
    //Método para construir la base del juego
    constructor() {
        this.puedeJugar = false;   //Controla si el usuario puede hacer acciones
        this.carta1 = null;         //Guarda la primera carta desvelada
        this.carta2 = null;         //Guarda la segunda

        this.imagenesDisponibles = [16, 7, 102, 103]; //Guarda información de las imágenes
        this.orderForThisRound = [];            //Almacena el orden de la ronda
        this.cartas = Array.from( document.querySelectorAll(".board-game figure") ); // ?
        this.parejasMaximas = this.imagenesDisponibles.length;      //Establece cuantas parejas como máximo hay

        this.comenzarJuego();
    }

    //Método que arranca el juego
    comenzarJuego() {
        this.parejasEncontradas = 0;
        this.reordenar();
        this.ponerImagenes();
        this.desvelarCartas();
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
            etiquetaImagen.src = `https://randomfox.ca/images/${imagen}.jpg`;

        }

    }

    //Sirve para el descubrimiento de cartas bocabajo al principio de la partida
    //Después de X segundos, se llama a ocultarCartas que las ocultará todas.
    desvelarCartas() {
        this.cartas.forEach(carta => carta.classList.add("descubierta"));
        setTimeout(() => {
            this.ocultarCartas();
        }, 10000);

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
                this.puedeJugar = false;
                setTimeout(this.comprobarganador.bind(this), 300)    
            }
            else {
                this.puedeJugar = false;
                setTimeout(this.resetearCartasDescubiertas.bind(this), 800)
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
        this.puedeJugar = true;
    }

    //Método que comprueba si ya hay un ganador, si existe, se crea un nuevo juego
    comprobarganador() {
        this.parejasEncontradas++;
        this.carta1 = null;
        this.carta2 = null;
        this.puedeJugar = true;

        if (this.parejasMaximas == this.parejasEncontradas) {

            alert("¡Ganaste!");
            this.nuevoJuego();
            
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
    new Memorion();
});