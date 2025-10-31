// Quiz questions and answers
const quizData = [
    {
        question: "Select all statements that are true about an algorithm from the options below.",
        options: [
            "It is a finite sequence of instructions",
            "Each instruction is written in Python",
            "Some instructions can be executed more than once",
            "Some instructions can be executed infinitely often"
        ],
        correctAnswers: [0, 2]
    },
    {
        question: "Which of the following problems are best solved using a data-centric approach?",
        options: [
            "Recognize the digits in a hand-written Aadhar number",
            "Given an integer, determine if it is a legal Aadhar number",
            "Given two sentences, determine if they have the same number of words",
            "Given two sentences, determine if they have the same meaning"
        ],
        correctAnswers: [0, 3]
    },
    {
        question: "Identify all true statements from the options below:",
        options: [
            "Since machine language consists of only 0's and 1's, it is easy to read code in machine language",
            "Since machine language consists of only 0's and 1's, it is easy to write code in machine language",
            "It is difficult for most humans to read assembly language",
            "It is difficult for most humans to write assembly language",
            "Code written in a high-level language must be converted to assembly language before a computer can understand it",
            "Code written in assembly language must be converted to machine language before a computer can understand it"
        ],
        correctAnswers: [2, 3, 5]
    },
    {
        question: "If the following statement is true, indicate whether it is a good reason For or Against using Generative AI to write code. Indicate Incorrect if the statement is false. Statement: Generative AI models always write correct code",
        options: ["For", "Against", "Incorrect"],
        correctAnswers: [2]
    },
    {
        question: "If the following statement is true, indicate whether it is a good reason For or Against using Generative AI to write code. Indicate Incorrect if the statement is false. Statement: Generative AI models rarely write correct code",
        options: ["For", "Against", "Incorrect"],
        correctAnswers: [2]
    },
    {
        question: "If the following statement is true, indicate whether it is a good reason For or Against using Generative AI to write code. Indicate Incorrect if the statement is false. Statement: Training Generative AI models increases CO2 emissions",
        options: ["For", "Against", "Incorrect"],
        correctAnswers: [1]
    },
    {
        question: "If the following statement is true, indicate whether it is a good reason For or Against using Generative AI to write code. Indicate Incorrect if the statement is false. Statement: Using Generative AI models increases CO2 emissions",
        options: ["For", "Against", "Incorrect"],
        correctAnswers: [1]
    },
    {
        question: "If the following statement is true, indicate whether it is a good reason For or Against using Generative AI to write code. Indicate Incorrect if the statement is false. Statement: Generative AI models can be trained on well-written code",
        options: ["For", "Against", "Incorrect"],
        correctAnswers: [0]
    },
    {
        question: "If the following statement is true, indicate whether it is a good reason For or Against using Generative AI to write code. Indicate Incorrect if the statement is false. Statement: Some Generative AI models may have misused open-source code for training",
        options: ["For", "Against", "Incorrect"],
        correctAnswers: [1]
    },
    {
        question: "Your friend performs an experiment in the REPL and observes the following: >>> (5 / 2) > (5 // 2) True. Select all true statements that help explain this observation.",
        options: [
            "The / operator has higher precedence than the // operator",
            "The expression (5 / 2) evaluates to the float value 2.5",
            "The expression (5 / 2) evaluates to the int value 3",
            "The expression (5 / 2) evaluates to the int value 2",
            "The expression (5 // 2) evaluates to the float value 2.5",
            "The expression (5 // 2) evaluates to the int value 3",
            "The expression (5 // 2) evaluates to the int value 2"
        ],
        correctAnswers: [1, 6]
    },
    {
        question: "Which of the following Python expressions will result in an error? Hint: Use a REPL to evaluate these expressions",
        options: [
            "(1 // 2) / 3",
            "1 // (2 / 3)",
            "(1 / 2) // 3",
            "1 / (2 // 3)",
            "None of these"
        ],
        correctAnswers: [3]
    },
    {
        question: "The population of India is between 140 crore and 150 crore (1.4 billion to 1.5 billion). How many bits will it take to represent this integer?",
        options: [
            "Less than 20",
            "20",
            "21",
            "30",
            "31",
            "40",
            "More than 40"
        ],
        correctAnswers: [4]
    },
    {
        question: "Which of the following are legal strings (str) in Python?",
        options: [
            '"Hello"',
            '"Hello\'',
            "'With AI's help'",
            "'With AI \\'s help'",
            '"""With AI\'s help"""'
        ],
        correctAnswers: [0, 3, 4]
    },
    {
        question: "Identify all expressions that evaluate to True",
        options: [
            "ord('A') == ord('a')",
            "ord('A') < ord('a')",
            "ord('A') == ord('A')",
            "ord('7') == 7",
            "(ord('A') - ord('a')) == (ord('B') - ord('b'))"
        ],
        correctAnswers: [1, 2, 4]
    },
    {
        question: "Your friend performs an experiment in the REPL and observes the following: >>> 2 ** 0.5 ** 2 == 2 False. Which of these modified expressions evaluate to True?",
        options: [
            "((2 ** 0.5) ** 2) == 2",
            "(2 ** (0.5 ** 2)) == 2",
            "((2.0 ** 0.5) ** 2.0) == 2.0",
            "None of these"
        ],
        correctAnswers: [3]
    },
    {
        question: "Your friend performs the following experiment in the REPL: >>> n = 10 >>> m = n + 1 >>> n = n + 1. After performing these three assignments, which of the following expressions will evaluate to True?",
        options: [
            "m == n",
            "n == 10",
            "m == n + 1",
            "n == n + 1"
        ],
        correctAnswers: [0]
    },
    {
        question: "Your friend initializes a variable n with some unknown value and then performs the following experiment in the REPL: >>> (n / 2) == (n // 2) True. Select all values that n can be from the options below.",
        options: ["-2", "-1", "0", "1", "2"],
        correctAnswers: [0, 2, 4]
    },
    {
        question: "Your friend initializes a variable n with some unknown value and then performs the following experiment in the REPL: >>> n + n * n == (n + n) * n True. Select all values that n can be from the options below.",
        options: ["-2", "-1", "0", "1", "2"],
        correctAnswers: [2, 3]
    },
    {
        question: "Your friend initializes a variable n with some unknown value and then performs the following experiment in the REPL: >>> n + n * 2 == (n + n) * 2 False. Select all values that n can be from the options below.",
        options: ["0", "0.0", "0.1", "''", "'1'"],
        correctAnswers: [2, 4]
    },
    {
        question: "Your friend initializes variables x and y with some unknown values and then performs the following experiment in the REPL: >>> x + y == y + x False. Which of these could have been the assignment statements performed by your friend?",
        options: [
            "x = 0",
            "x = '0'",
            "x = 0.1",
            "y = 1",
            "y = '1'",
            "y = 0.3"
        ],
        correctAnswers: [1, 4]
    },
    {
        question: "Your friend performs the following experiment in the REPL: >>> Ord('A') NameError: name 'Ord' is not defined. Did you mean: 'ord'? What should your friend have typed?",
        options: [
            "ord(A)",
            "ord('A')",
            "'ord'(A)",
            "'ord'('A')",
            "None of these"
        ],
        correctAnswers: [1]
    },
    {
        question: "Your friend performs the following experiment in the REPL: >>> radius = input('Radius: ') Radius: 0.5 >>> 2 * radius. What will be printed in the REPL?",
        options: [
            "An error message",
            "1",
            "1.0",
            "'0.50.5'",
            "None of these"
        ],
        correctAnswers: [3]
    },
    {
        question: "Your friend performs the following experiment in the REPL: >>> ord(max('Zero')) 114. Explanation: We first evaluate Blank1, which is the value Blank2, and then we evaluate Blank3, which is 114. To complete the above explanation, what are Blank1, Blank2, and Blank3?",
        options: [
            "Blank1 is ord('Zero')",
            "Blank1 is ord('Z')",
            "Blank1 is max('Zero')",
            "Blank2 is 114",
            "Blank2 is 'r'",
            "Blank3 is max(114)",
            "Blank3 is max('r')",
            "Blank3 is ord('r')"
        ],
        correctAnswers: [2, 4, 7]
    },
    {
        question: "Your friend performs the following experiment in the REPL: >>> x = input('Do you want to return? ') Do you want to return? Yes. Instead of x, which of the following would be the most appropriate variable name?",
        options: [
            "return",
            "Return",
            "response",
            "do-you-want-to-return"
        ],
        correctAnswers: [2]
    },
    {
        question: "Your friend performs the following experiment in the REPL: >>> x = float(input('Net import value (in lakhs): ')) 66.5. Instead of x, which of the following would be the most appropriate variable name?",
        options: [
            "niv",
            "import",
            "netImportValue",
            "net_import_value"
        ],
        correctAnswers: [3]
    }
];

// Game state
let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];
let timeElapsed = 0;
let timerInterval;

// DOM elements
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress');
const scoreDisplay = document.getElementById('score-display');
const scorePercentage = document.getElementById('score-percentage');
const totalQuestionsEl = document.getElementById('total-questions');
const performanceText = document.getElementById('performance-text');
const timerEl = document.getElementById('timer');

// Start quiz
startBtn.addEventListener('click', () => {
    welcomeScreen.classList.remove('active');
    quizScreen.classList.add('active');
    startTimer();
    loadQuestion();
});

// Next button state
let answerChecked = false;

// Next button
nextBtn.addEventListener('click', () => {
    if (!answerChecked) {
        // First click: check answer and show feedback
        checkAnswer();
        answerChecked = true;
        nextBtn.textContent = currentQuestion < quizData.length - 1 ? 'Next Question' : 'View Results';
    } else {
        // Second click: move to next question or show results
        answerChecked = false;
        nextBtn.textContent = 'Next Question';
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
});

// Restart quiz
restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    selectedAnswers = [];
    timeElapsed = 0;
    resultsScreen.classList.remove('active');
    quizScreen.classList.add('active');
    startTimer();
    loadQuestion();
});

// Load question
function loadQuestion() {
    const question = quizData[currentQuestion];
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    questionText.textContent = question.question;
    
    // Update progress
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    selectedAnswers = [];
    nextBtn.disabled = true;
    
    // Create options
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `option-${index}`;
        checkbox.value = index;
        checkbox.addEventListener('change', () => handleOptionSelect(index, checkbox.checked));
        
        const label = document.createElement('label');
        label.htmlFor = `option-${index}`;
        label.textContent = option;
        
        optionDiv.appendChild(checkbox);
        optionDiv.appendChild(label);
        optionsContainer.appendChild(optionDiv);
    });
}

// Handle option selection
function handleOptionSelect(index, checked) {
    if (checked) {
        selectedAnswers.push(index);
    } else {
        selectedAnswers = selectedAnswers.filter(i => i !== index);
    }
    nextBtn.disabled = selectedAnswers.length === 0;
}

// Check answer
function checkAnswer() {
    const question = quizData[currentQuestion];
    const isCorrect = arraysEqual(selectedAnswers.sort(), question.correctAnswers.sort());
    
    if (isCorrect) {
        score++;
    }
    
    // Show correct/incorrect feedback
    question.correctAnswers.forEach(index => {
        const option = optionsContainer.children[index];
        option.classList.add('correct');
    });
    
    if (!isCorrect) {
        selectedAnswers.forEach(index => {
            if (!question.correctAnswers.includes(index)) {
                const option = optionsContainer.children[index];
                option.classList.add('incorrect');
            }
        });
    }
    
    // Disable checkboxes
    Array.from(optionsContainer.children).forEach(option => {
        const checkbox = option.querySelector('input');
        checkbox.disabled = true;
        option.classList.add('selected');
    });
}

// Show results
function showResults() {
    clearInterval(timerInterval);
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    const percentage = Math.round((score / quizData.length) * 100);
    scoreDisplay.textContent = score;
    scorePercentage.textContent = percentage + '%';
    totalQuestionsEl.textContent = quizData.length;
    
    // Performance message
    if (percentage >= 90) {
        performanceText.textContent = "Outstanding! You're a quiz master! 🌟";
    } else if (percentage >= 75) {
        performanceText.textContent = "Great job! You did really well! 👏";
    } else if (percentage >= 60) {
        performanceText.textContent = "Good effort! Keep practicing! 💪";
    } else if (percentage >= 50) {
        performanceText.textContent = "Not bad! You're getting there! 😊";
    } else {
        performanceText.textContent = "Don't give up! Practice makes perfect! 📚";
    }
}

// Start timer
function startTimer() {
    timeElapsed = 0;
    timerInterval = setInterval(() => {
        timeElapsed++;
        const minutes = Math.floor(timeElapsed / 60);
        const seconds = timeElapsed % 60;
        timerEl.textContent = `⏱ ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// Utility function to compare arrays
function arraysEqual(a, b) {
    return a.length === b.length && a.every((val, index) => val === b[index]);
}

