// Variables globales
let cards = [];
let flippedCards = [];
let matchedCards = [];
let attempts = 0;
let timeElapsed = 0;
let timerInterval;
let gameMode = 'singlePlayer';
let difficultyLevel = 'easy';
let cardSet = 'daw';

// Función para generar las cartas
function generateCards() {
    const cardSetImages = [];
    switch (cardSet) {
        case 'daw':
            cardSetImages = [
                'images/daw/ableton.png',
                'images/daw/audacity.png',
                'images/daw/cubase.png',
                'images/daw/FLStudio.png',
                'images/daw/logic.png',
                'images/daw/protools.png',
            ];
            break;
        // Agregar más conjuntos de cartas aquí
    }
    for (let i = 0; i < 12; i++) {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.image = cardSetImages[i % cardSetImages.length];
        cards.push(card);
    }
    shuffleCards();
}

// Función para barajar las cartas
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    renderCards();
}

// Función para renderizar las cartas
function renderCards() {
    const gameContainer = document.getElementById('game-container');
    gameContainer.innerHTML = '';
    cards.forEach((card) => {
        gameContainer.appendChild(card);
    });
}

// Función para voltear una carta
function flipCard(card) {
    card.classList.add('flipped');
    flippedCards.push(card);
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 1000);
    }
}

// Función para verificar si dos cartas coinciden
function checkMatch() {
    const card1 = flippedCards[0];
    const card2 = flippedCards[1];
    if (card1.dataset.image === card2.dataset.image) {
        matchedCards.push(card1, card2);
        card1.classList.add('matched');
        card2.classList.add('matched');
        attempts++;
        updateGameInfo();
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        attempts++;
        updateGameInfo();
    }
    flippedCards = [];
}

// Función para actualizar la información del juego
function updateGameInfo() {
    const timeElapsedElement = document.getElementById('time-elapsed');
    const attemptsElement = document.getElementById('attempts');
    const scoreElement = document.getElementById('score');
    timeElapsedElement.textContent = `Tiempo transcurrido: ${timeElapsed} segundos`;
    attemptsElement.textContent = `Intentos: ${attempts}`;
    scoreElement.textContent = `Puntuación: ${matchedCards.length / 2}`;
}

// Función para reiniciar el juego
function resetGame() {
    cards = [];
    flippedCards = [];
    matchedCards = [];
    attempts = 0;
    timeElapsed = 0;
    timerInterval = null;
    generateCards();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    generateCards();
    document.getElementById('reset-btn').addEventListener('click', resetGame);
    document.getElementById('instructions-btn').addEventListener('click', () => {
        // Mostrar instrucciones en ventana modal
    });
    document.getElementById('about-btn').addEventListener('click', () => {
        // Mostrar información sobre el juego en ventana modal
    });
});

// Timer
timerInterval = setInterval(() => {
    timeElapsed++;
}, 1000);