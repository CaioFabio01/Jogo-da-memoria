const emojis = ['🐶', '🐶', '🐱', '🐱', '🐭', '🐭', '🐹', '🐹', '🐰', '🐰', '🦊', '🦊', '🐻', '🐻', '🐼', '🐼'];
        
let shuffledEmojis = emojis.sort(() => 0.5 - Math.random());

const grid = document.getElementById('grid');
let cardsChosen = [];
let cardsChosenIds = [];
let cardsWon = [];
let score = 0;

const scoreDisplay = document.getElementById('score');

function createBoard() {
    for (let i = 0; i < shuffledEmojis.length; i++) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = i; 
        card.innerHTML = shuffledEmojis[i]; 
        card.addEventListener('click', flipCard); 
        grid.appendChild(card);
    }
}

function flipCard() {
    let cardId = this.dataset.id;
    
    if (cardsChosenIds.includes(cardId) || this.classList.contains('matched') || cardsChosen.length === 2) {
        return;
    }
    
    cardsChosen.push(shuffledEmojis[cardId]);
    cardsChosenIds.push(cardId);
    this.classList.add('flipped');

    if (cardsChosen.length === 2) {
        setTimeout(checkForMatch, 600); 
    }
}

function checkForMatch() {
    const cards = document.querySelectorAll('.card');
    const optionOneId = cardsChosenIds[0];
    const optionTwoId = cardsChosenIds[1];

    if (cardsChosen[0] === cardsChosen[1]) {
        cards[optionOneId].classList.add('matched');
        cards[optionTwoId].classList.add('matched');
        cardsWon.push(cardsChosen);
    } else {
        cards[optionOneId].classList.remove('flipped');
        cards[optionTwoId].classList.remove('flipped');
    }

    cardsChosen = [];
    cardsChosenIds = [];

    if (cardsWon.length === emojis.length / 2) {
        setTimeout(() => alert('Parabéns! Você encontrou todos os pares! 🎉'), 300);
    }
}

createBoard();
