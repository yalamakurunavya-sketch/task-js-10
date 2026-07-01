const questions = [
    {
        question: "Which HTML element is used for the largest heading?",
        options: [
            "&lt;h6&gt;",
            "&lt;heading&gt;",
            "&lt;head&gt;",
            "&lt;h1&gt;"
        ],
        answer: 3
    },

    {
        question: "Which HTML attribute specifies the image source?",
        options: [
            "href",
            "src",
            "alt",
            "link"
        ],
        answer: 1
    },

    {
        question: "Which CSS property is used to change the background color of an element?",
        options: [
            "color",
            "background-color",
            "bgcolor",
            "background-image"
        ],
        answer: 1
    },

    {
        question: "Which CSS property controls the space outside an element's border?",
        options: [
            "padding",
            "border",
            "margin",
            "spacing"
        ],
        answer: 2
    },

    {
        question: "Which CSS property is used to make a container a Flexbox?",
        options: [
            "display: flex",
            "position: flex",
            "flex: display",
            "layout: flex"
        ],
        answer: 0
    },

    {
        question: "Which JavaScript keyword is used to declare a block-scoped variable?",
        options: [
            "var",
            "let",
            "int",
            "define"
        ],
        answer: 1
    },

    {
        question: "Which operator checks both value and data type in JavaScript?",
        options: [
            "==",
            "=",
            "===",
            "!="
        ],
        answer: 2
    },

    {
        question: "What is the output of typeof null in JavaScript?",
        options: [
            "\"null\"",
            "\"object\"",
            "\"undefined\"",
            "\"boolean\""
        ],
        answer: 1
    },

    {
        question: "Which JavaScript method is used to select an element by its ID?",
        options: [
            "document.querySelector()",
            "document.getElementsByClassName()",
            "document.getElementById()",
            "document.getElement()"
        ],
        answer: 2
    },

    {
        question: "Which HTML tag is used to insert a line break?",
        options: [
             "&lt;break&gt;",
            "&lt;lb&gt;",
            "&lt;br&gt;",
            "&lt;hr&gt;"
        ],
        answer: 2
    }
];
const welcome = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startQuiz");
const next = document.getElementById("next");
const previous = document.getElementById("previous");
const submit = document.getElementById("submit");
const restartBtn = document.getElementById("restartBtn");
const numbers = document.getElementById("questionnumbers");
const questionText = document.getElementById("question");
const options = document.getElementById("options");
const scoreText = document.getElementById("score");
const correctText = document.getElementById("correct");
const wrongText = document.getElementById("wrong");
const percentageText = document.getElementById("percentage");
const message = document.getElementById("message");
let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);
startBtn.addEventListener("click", function () {
    welcome.style.display = "none";
    quizScreen.style.display = "block";
    showQuestion();
});
function showQuestion() {
    let current = questions[currentQuestion];
    numbers.textContent = "Question " + (currentQuestion + 1) + " of " + questions.length;
    document.getElementById("progressBar").style.width =((currentQuestion + 1) / questions.length) * 100 + "%";
    questionText.textContent = current.question;
    options.innerHTML = "";
    for (let i = 0; i < current.options.length; i++) {
        options.innerHTML += `
            <input type="radio" name="option" value="${i}">
            ${current.options[i]}
            <br><br>`;
    }
    if (currentQuestion == 0) {
        previous.style.display = "none";
    } else {
        previous.style.display = "inline";
    }
    if (currentQuestion == questions.length - 1) {
        next.style.display = "none";
        submit.style.display = "inline";
    } else {
        next.style.display = "inline";
        submit.style.display = "none";
    }
}
function saveAnswer() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (selected) {
        userAnswers[currentQuestion] = Number(selected.value);
    }
}
next.addEventListener("click", function () {
    saveAnswer();
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
});
previous.addEventListener("click", function () {
    saveAnswer();
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});
function submitQuiz() {
    saveAnswer();
    score = 0;
    for (let i = 0; i < questions.length; i++) {
        if (userAnswers[i] == questions[i].answer) {
            score++;
        }
    }
    quizScreen.style.display = "none";
    resultScreen.style.display = "block";
    scoreText.textContent = "Score: " + score + "/" + questions.length;
    correctText.textContent = "Correct: " + score;
    wrongText.textContent = "Wrong: " + (questions.length - score);
    let percentage = score * 10;
    percentageText.textContent = "Percentage: " + percentage + "%";
    if (percentage >= 80) {
        message.textContent = "Excellent!";
    } else if (percentage >= 50) {
        message.textContent = "Good Job!";
    } else {
        message.textContent = "Keep Practicing!";
    }
}
submit.addEventListener("click", submitQuiz);
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = new Array(questions.length).fill(null);
    resultScreen.style.display = "none";
    welcome.style.display = "block";
}
restartBtn.addEventListener("click", restartQuiz);