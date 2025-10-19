const readline = require('readline');

// Setup for reading input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Questions Array
const questions = [
  { question: "What is 2 + 2?", options: ["3", "4", "5"], answer: "4" },
  { question: "What is the capital of France?", options: ["Paris", "Rome", "Berlin"], answer: "Paris" }
];

// Game state variables
let userScore = 0;
let currentQuestionIndex = 0;
const questionTimeLimit = 10 * 1000; // 10 seconds per question
const gameTimeLimit = 60 * 1000; // 60 seconds for the entire game

// Function to start the game
function startGame() {
  console.log("Welcome to the Trivia Game!");
  console.log("Answer the questions within the time limit.");
  userScore = 0;
  currentQuestionIndex = 0;
  askQuestion();

  // Start overall game timer
  setTimeout(() => {
    console.log("\nThe game has timed out!");
    endGame();
  }, gameTimeLimit);
}

// Function to ask a question
function askQuestion() {
  if (currentQuestionIndex < questions.length) {
    const currentQuestion = questions[currentQuestionIndex];
    console.log(`${currentQuestion.question}\nOptions: ${currentQuestion.options.join(", ")}`);

    // Timer for individual question
    const timer = setTimeout(() => {
      console.log("\nTime's up!");
      currentQuestionIndex++;
      askQuestion();
    }, questionTimeLimit);

    rl.question('Your answer: ', (answer) => {
      clearTimeout(timer); // Clear question timer
      validateAnswer(answer, currentQuestion.answer);
      currentQuestionIndex++;
      askQuestion();
    });
  } else {
    endGame();
  }
}

// Function to validate the answer
function validateAnswer(userAnswer, correctAnswer) {
  if (userAnswer.trim().toLowerCase() === correctAnswer.toLowerCase()) {
    console.log("Correct!");
    userScore++;
  } else {
    console.log("Incorrect!");
  }
}

// Function to end the game and display the score
function endGame() {
  console.log(`Game Over! Your score is ${userScore} out of ${questions.length}`);
  rl.close();
}

// Start the game
startGame();