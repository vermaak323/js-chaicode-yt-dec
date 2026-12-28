// Project 4: Guess the Number
// Generate a random number between 1 and 100, track previous guesses and
// remaining attempts (10), give high/low feedback in `.lowOrHi`, and support starting a new game.

const randomNumber = parseInt(Math.random() * 100 + 1)
const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const guessSlot = document.querySelector('.guesses')
const lastResult = document.querySelector('.lastResult')
const lowOrHi = document.querySelector('.lowOrHi')
const resultParas = document.querySelector('.resultParas')

const p = document.createElement('p')

let prevGuess = []
let numGuess = 1
let playGame = true

if (playGame) {
    submit.addEventListener('click', function (e) {
        e.preventDefault()
        const guess = parseInt(userInput.value)
        console.log(guess);
        validateGuess(guess)
    })
}

function validateGuess(guess) {
    //valid number is guessed or not ya fir negative values ya fir >100 
    if (isNaN(guess)) {
        alert('Please enter a valid number')
    } else if (guess < 1) {
        alert('Please enter a number more than 1')
    } else if (guess > 100) {
        alert('Please enter a number less than 100')
    } else {
        prevGuess.push(guess)
        if (numGuess === 11) {
            displayGuess(guess)
            displayMessage(`Game Over! Random number was ${randomNumber}`)
            endGame()
        } else {
            displayGuess(guess)
            checkGuess(guess)
        }

    }


}

function checkGuess(guess) {
    if (guess === randomNumber) {
        displayMessage(`You guessed it right!`)
        endGame()
    }
    else if
}

function displayGuess(guess) {

}


function displayMessage(messsage) {
    //for DOM interaction
}

function newGame() {

}

function endGame() {

}
