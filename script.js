const wordText = document.querySelector(".hint-text b");
const userInput = document.querySelector("#user-input");
const hangmanImg = document.querySelector("#hangman-img");
const modal = document.querySelector(".game-modal");
const playAgainBtn = document.querySelector(".play-again");
const modalTitle = document.querySelector("#modal-title");
const modalWord = document.querySelector("#modal-word");
const modalGif = document.querySelector("#modal-gif");
const statusText = document.querySelector(".status-text b");
const wordDisplay = document.querySelector(".word-display");

let currentWord = "";
let correctLetters = [];
let wrongGuesses = 0;
const maxGuesses = 6;

const getRandomWord = () => {
    // Select a random word and hint from wordList which comes from word.js
    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    wordText.innerText = hint;
    userInput.value = "";
    hangmanImg.src = "hangman-0.svg"; // Default thinking image equivalent
    statusText.innerText = "";
    statusText.style.color = "black";
    wrongGuesses = 0;
    correctLetters = [];
    modal.classList.remove("show");
    
    wordDisplay.innerHTML = word.split("").map(() => `<li class="letter"></li>`).join("");
};

const handleGuess = (e) => {
    let char = e.target.value.toLowerCase();
    e.target.value = ""; // Clear input immediately
    
    // Ignore non-alphabet characters, empty strings, or already guessed correctly
    if (!char.match(/^[a-z]+$/) || char.length === 0 || correctLetters.includes(char)) return;
    
    if (wrongGuesses >= maxGuesses) return;

    if (currentWord.includes(char)) {
        correctLetters.push(char);
        const lettersElements = wordDisplay.querySelectorAll(".letter");
        currentWord.split("").forEach((letter, index) => {
            if (letter === char) {
                lettersElements[index].innerText = char;
            }
        });
        
        statusText.innerText = "Correct letter!";
        statusText.style.color = "green";

        // Check if won
        const allGuessed = currentWord.split("").every(letter => correctLetters.includes(letter));
        if (allGuessed) {
            setTimeout(() => {
                modalGif.src = "victory.gif";
                modalTitle.innerText = "You Won!";
                modalWord.innerText = currentWord;
                modal.classList.add("show");
            }, 300);
        }
    } else {
        wrongGuesses++;
        hangmanImg.src = `hangman-${wrongGuesses}.svg`;
        statusText.innerText = `Wrong letter! (${wrongGuesses}/${maxGuesses})`;
        statusText.style.color = "red";
        
        if (wrongGuesses >= maxGuesses) {
            setTimeout(() => {
                modalGif.src = "lost.gif";
                modalTitle.innerText = "Game Over!";
                modalWord.innerText = currentWord;
                modal.classList.add("show");
            }, 300);
        }
    }
};

// Start the game initially
getRandomWord();

userInput.addEventListener("input", handleGuess);

// Optional: Also listen to physical keyboard press if they aren't focused on the input box
document.addEventListener("keydown", (e) => {
    // If modal is open, prevent input
    if (modal.classList.contains("show")) return;
    
    // If typing logic should trigger
    if (e.key.match(/^[a-z]$/i) && document.activeElement !== userInput) {
        userInput.value = e.key;
        userInput.dispatchEvent(new Event('input'));
    }
});

playAgainBtn.addEventListener("click", getRandomWord);
