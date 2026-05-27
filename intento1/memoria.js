const selectores = {
    contenedorTablero : document.querySelector('.contenedor-tablero'),
    tablero : document.querySelector('.tablero'),
    movimientos : document.querySelector('.movimientos'),
    timer : document.querySelector('.timer'),
    comienzo : document.querySelector('button'),
    victoria : document.querySelector('.victoria')
};

const estado = {
    juegoEmpezado : false,
    cartasVolteadas : 0,
    totalVolteos : 0,
    tiempoTotal : 0,
    loop : null
};

const barajar = array => {
    const arrayclonado = [...array];

    for(let i = arrayclonado.length - 1; i > 0; i--){
        const indicealeatorio = Math.floor(Math.random() * (i+1));
        const original = arrayclonado[i]

        arrayclonado[i] = arrayclonado[indicealeatorio];
        arrayclonado[indicealeatorio] = original
    }
    return arrayclonado
}

const escogerAleatorio = (array, items) => {
    const arrayclonado = [...array];
    const randomPicks = [];

    for(let i=0; i<items; i++){
        const indicealeatorio = Math.floor(Math.random() * arrayclonado.length);

        randomPicks.push(arrayclonado[indicealeatorio]);
        arrayclonado.splice(indicealeatorio, 1);
    }
    return randomPicks;
}

const generarJuego = () => {
    const dimensiones = selectores.tablero.getAttribute('data-dimension');

    if (dimensiones % 2 !== 0){
        throw new Error("Las dimensiones del tablero deben ser un número par")
    }

    const imagenes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
    const picks = escogerAleatorio(imagenes, (dimensiones*dimensiones)/2);
    const items = barajar([...picks, ...picks]);
    const cartas = `
        <div class="tablero" style="grid-template-columns: repeat(${dimensiones}),
        auto)">
            ${items.map(item => `
            <div class = "carta">
                <div class="carta-anverso"></div>
                <div class="carta-reverso">${item}</div>
            </div>
            `).join('')}
        </div>
    `

    const parser = new DOMParser().parseFromString(cartas, 'text/html');
    selectores.tablero.replaceWith(parser.querySelector('.tablero'))
};

const comenzarJuego = () => {
    estado.juegoEmpezado = true;
    selectores.comienzo.classList.add('desactivado');

    estado.loop = setInterval(() => {
        estado.tiempoTotal++;
        selectores.movimientos.innerText = `${estado.totalVolteos} movimientos`;
        selectores.timer.innerText = `Tiempo: ${estado.tiempoTotal} segundos`
    }, 1000)
}
const esconderCarta = () => {
    document.querySelectorAll('.carta:not(.emparejada)').forEach(carta => {
        carta.classList.remove('.volteada');
    });

    estado.cartasVolteadas = 0;
}

const desvelarCarta = carta => {
    estado.cartasVolteadas++;
    estado.totalVolteos++;

    if(!estado.juegoEmpezado){
        comenzarJuego()
    }
    if(estado.cartasVolteadas <= 2){
        carta.classList.add('volteada')
    }
    if(estado.cartasVolteadas === 2){
        const cartasvolteadas = document.querySelectorAll('.volteada:not(.emparejada)');
        if (cartasvolteadas[0].innerText === cartasvolteadas[1].innerText){
            cartasvolteadas[0].classList.add('.emparejada');
            cartasvolteadas[1].classList.add('.emparejada')
        }

        setTimeout(() => {
            esconderCarta()
        }, 1000)
    }
    if(!document.querySelectorAll('.carta:not(volteada)').length) {
        setTimeout(() => {
            selectores.contenedorTablero.classList.add('volteada')
            selectores.victoria.innerHTML = `
            <span class="victoria-text">
                Tú ganas!<br />
                con <span class="destacado">${estado.totalVolteos}</span>
                en <span class="highlight">${estado.totalTime}</span>
                segundos
            </span
            `

            clearInterval(estado.loop)
        }, 1000)
    }
}
    const eventListeners = () => {
        document.addEventListener('click', event => {
            const eventTarget = event.target;
            const eventParent = eventTarget.parentElement;

            if(eventTarget.className.includes('carta') && !eventParent.className.
            includes('volteada')){
                desvelarCarta(eventParent)
            }else if(eventTarget.nodeName === 'BUTTON' && !eventTarget.className.
                includes('desactivado')){
                    comenzarJuego();
                }
        })
    }

