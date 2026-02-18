const phrases = [
    "Cada propósito comienza con un sueño",
    "Cada propósito comienza con un sueño",
    "El empoderamiento transforma vidas",
    "El empoderamiento transforma vidas",
    "Juntos podemos cambiar el mundo",
    "Juntos podemos cambiar el mundo",
    "Tu visión puede inspira a otros",
    "Tu visión puede inspira a otros",
    "El éxito viene de la perseverancia",
    "El éxito viene de la perseverancia"
];

let cards = [];
let flipped = [];
let matched = [];
let moves = 0;
let isProcessing = false;

const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const matchesDisplay = document.getElementById('matches');
const resetBtn = document.getElementById('resetBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const victoryMessage = document.getElementById('victoryMessage');
const victoryText = document.getElementById('victoryText');

function init() {
    cards = [];
    flipped = [];
    matched = [];
    moves = 0;
    isProcessing = false;
    
    victoryMessage.classList.add('hidden');
    movesDisplay.textContent = '0';
    matchesDisplay.textContent = '0/5';
    
    // Crear cartas
    const shuffled = [...phrases].sort(() => Math.random() - 0.5);
    shuffled.forEach((phrase, index) => {
        cards.push({
            id: index,
            phrase: phrase,
            flipped: false,
            matched: false
        });
    });
    
    renderBoard();
}

function renderBoard() {
    gameBoard.innerHTML = '';
    cards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.textContent = card.flipped || card.matched ? card.phrase : '?';
        
        if (card.matched) {
            cardEl.classList.add('matched');
        } else if (card.flipped) {
            cardEl.classList.add('flipped');
        }
        
        cardEl.addEventListener('click', () => flipCard(index));
        gameBoard.appendChild(cardEl);
    });
}

function flipCard(index) {
    if (isProcessing || cards[index].flipped || cards[index].matched || flipped.includes(index)) {
        return;
    }
    
    flipped.push(index);
    cards[index].flipped = true;
    renderBoard();
    
    if (flipped.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    isProcessing = true;
    moves++;
    movesDisplay.textContent = moves;
    
    const [first, second] = flipped;
    const match = cards[first].phrase === cards[second].phrase;
    
    setTimeout(() => {
        if (match) {
            cards[first].matched = true;
            cards[second].matched = true;
            matched.push(first, second);
            matchesDisplay.textContent = `${matched.length / 2}/5`;
            
            flipped = [];
            isProcessing = false;
            
            if (matched.length === 10) {
                showVictory();
            }
        } else {
            cards[first].flipped = false;
            cards[second].flipped = false;
            flipped = [];
            isProcessing = false;
        }
        
        renderBoard();
    }, 1000);
}

function showVictory() {
    victoryText.textContent = `¡Ganaste en ${moves} movimientos! 🏆`;
    victoryMessage.classList.remove('hidden');
}

resetBtn.addEventListener('click', init);
playAgainBtn.addEventListener('click', () => {
    init();
});

// Iniciar el juego
init();
