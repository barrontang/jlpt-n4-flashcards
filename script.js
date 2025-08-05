const flashcardContainer = document.getElementById('flashcard');
const frontElement = document.getElementById('front');
const backElement = document.getElementById('back');
const currentCardDisplay = document.getElementById('current-card');
const totalCardsDisplay = document.getElementById('total-cards');

let flashcards = [];
let currentCardIndex = 0;

// Fetch flashcards from JSON file
fetch('flashcards.json')
    .then(response => response.json())
    .then(data => {
        flashcards = data;
        totalCardsDisplay.textContent = flashcards.length;
        updateCard();
    })
    .catch(error => console.error('Error loading flashcards:', error));

// Update card display
function updateCard() {
    frontElement.textContent = flashcards[currentCardIndex].front;
    backElement.textContent = flashcards[currentCardIndex].back;
    currentCardDisplay.textContent = currentCardIndex + 1;
    flashcardContainer.classList.remove('flipped');
}

// Flip card
function flipCard() {
    flashcardContainer.classList.toggle('flipped');
}

// Next card
function nextCard() {
    if (currentCardIndex < flashcards.length - 1) {
        currentCardIndex++;
        updateCard();
    }
}

// Previous card
function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
    }
}

// Shuffle cards
function shuffleCards() {
    for (let i = flashcards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
    }
    currentCardIndex = 0;
    updateCard();
}

// Initialize on load
window.onload = () => {
    totalCardsDisplay.textContent = flashcards.length;
    updateCard();
};