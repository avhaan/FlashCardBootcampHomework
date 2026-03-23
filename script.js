const flashcards = [
  { term: "HTML", definition: "HyperText Markup Language" },
  { term: "CSS", definition: "Cascading Style Sheets" },
  { term: "JavaScript", definition: "Programming language of the web" },
];

const addButton = document.getElementById("add-card-btn");
let flashcardText = document.getElementById("card-content");
const flashcardButton = document.getElementById("flashcard");
const nextButton = document.getElementById('next-btn');
const prevButton = document.getElementById('prev-btn');
let term = document.getElementById('new-term');
let definition = document.getElementById('new-definition');

// You can use flashcards.length to get the length of the array

// These two variables will come in handy
let currentIndex = 0;
let showingTerm = true;
// Start with this function to simply display the card
function displayCard() {
  flashcardText.innerText = ` ${flashcards[currentIndex].term}`;
}
function cardOnClick() {
  if (showingTerm == false) {
    flashcardText.innerText = ` ${flashcards[currentIndex].term}`;
    showingTerm = true;
  } else {
    flashcardText.innerText = ` ${flashcards[currentIndex].definition}`;
    showingTerm = false;
  }
}

function previous() {
    if (currentIndex != 0) {
        currentIndex--;
        displayCard();
    }
}

function next() {
    if (currentIndex < flashcards.length - 1 ) {
        currentIndex++;
        displayCard();
    }
}

function add() {
    flashcards.push({term: term.value, definition: definition.value})
}

// The rest of the code you will write is apart of event listeners

// This line will display the card when the page is refreshed
window.onload = displayCard;
flashcardButton.addEventListener("click", () => cardOnClick());
prevButton.addEventListener('click', () => previous());
nextButton.addEventListener('click', () => next());
addButton.addEventListener('click', () => add());

