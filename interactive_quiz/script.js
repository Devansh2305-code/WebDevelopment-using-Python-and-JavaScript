/* TASK 4: Quiz Logic & Interactivity
   This script manages the state of the quiz, handles user input, 
   and updates the UI dynamically.
*/

// 1. Data Structure: Array of Objects to store questions and answers
const quizDatabase = [
    {
        question: "Which keyword is used to declare a constant in JS?",
        options: ["var", "let", "constant", "const"],
        correct: 3
    },
    {
        question: "What does the 'DOM' stand for?",
        options: ["Data Object Model", "Document Object Model", "Digital Object Mode", "Direct Object Management"],
        correct: 1
    },
    {
        question: "Which method is used to write text into the browser console?",
        options: ["console.print()", "console.write()", "console.log()", "console.output()"],
        correct: 2
    }
];

// 2. State Variables: Tracking the user's progress
let currentQuestionIndex = 0;
let userScore = 0;

// 3. Core Function: Initialize and display the question
function loadQuestion() {
    const currentData = quizDatabase[currentQuestionIndex];
    const questionEl = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');

    // Update the question text
    questionEl.innerText = currentData.question;
    
    // Clear previous options to prevent stacking
    optionsContainer.innerHTML = '';
    
    // Task 4: Create multiple-choice buttons dynamically
    currentData.options.forEach((choice, index) => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.classList.add('option-btn');
        
        // Capture user selection via event handling
        button.onclick = () => handleSelection(index, button);
        optionsContainer.appendChild(button);
    });

    // Update Progress Bar (Visual UX enhancement)
    const progress = document.getElementById('progress');
    const progressWidth = (currentQuestionIndex / quizDatabase.length) * 100;
    progress.style.width = `${progressWidth}%`;
}

// 4. Logic Function: Check if the answer is correct
function handleSelection(selectedIndex, selectedBtn) {
    const correctIndex = quizDatabase[currentQuestionIndex].correct;
    const allButtons = document.querySelectorAll('.option-btn');

    // Disable all options after one is clicked to prevent multiple guesses
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        // Track and update score
        userScore++;
        selectedBtn.classList.add('correct'); // Visual feedback for correct
    } else {
        selectedBtn.classList.add('wrong'); // Visual feedback for incorrect
        // Subtly show the user the right answer
        allButtons[correctIndex].classList.add('correct');
    }

    // Show the "Next" button only after an answer is chosen
    document.getElementById('next-btn').classList.remove('hidden');
}

// 5. Navigation Function: Move between questions
function handleNext() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizDatabase.length) {
        loadQuestion();
        document.getElementById('next-btn').classList.add('hidden');
    } else {
        // Task 5: Final Score display
        displayResults();
    }
}

// 6. Task 5: Result Display Logic
function displayResults() {
    document.getElementById('quiz-screen').classList.add('hidden');
    const resultScreen = document.getElementById('result-screen');
    resultScreen.classList.remove('hidden');

    const scoreText = document.getElementById('score-text');
    const feedback = document.getElementById('feedback-msg');

    scoreText.innerText = `Final Score: ${userScore} / ${quizDatabase.length}`;

    // Conditional feedback messages
    if (userScore === quizDatabase.length) {
        feedback.innerText = "Excellent! You mastered the quiz.";
    } else if (userScore >= 1) {
        feedback.innerText = "Good job! Keep practicing.";
    } else {
        feedback.innerText = "Try again! You'll get it next time.";
    }
}

// 7. Task 6: Bonus Restart Feature
function restartQuiz() {
    // Reset state variables
    userScore = 0;
    currentQuestionIndex = 0;

    // Toggle visibility back to start
    document.getElementById('result-screen').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    
    // Call the start function to reload UI
    startQuiz(); 
}

// Helper to bridge intro screen and the first question
function startQuiz() {
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    loadQuestion();
}