// Image sliders
document.querySelectorAll(".property-image[data-images]").forEach((container) => {
    const images = JSON.parse(container.dataset.images);
    const image = container.querySelector(".property-slider-image");
    const previousButton = container.querySelector(".image-slider-prev");
    const nextButton = container.querySelector(".image-slider-next");
    let imageIndex = 0;

    if (!image || !previousButton || !nextButton || images.length < 2) {
        return;
    }

    previousButton.addEventListener("click", () => {
        imageIndex = (imageIndex - 1 + images.length) % images.length; // grizam >> ne - >> mass
        image.src = images[imageIndex];
    });

    nextButton.addEventListener("click", () => {
        imageIndex = (imageIndex + 1) % images.length;
        image.src = images[imageIndex];
    });
});

// Theme
const themeToggle = document.querySelector("#theme-toggle");
const themedSections = document.querySelectorAll(
    ".content, #optionsPanel, .asidebar, .math-game"
);
const currentTheme = localStorage.getItem("site-theme") === "dark" ? "dark" : "light";

const applyTheme = (theme) => {
    themedSections.forEach((section) => {
        section.dataset.theme = theme;
    });
};

if (themeToggle) {
    themeToggle.value = currentTheme; // Set the toggle to the current theme
    themeToggle.addEventListener("change", () => {
        const theme = themeToggle.value;
        localStorage.setItem("site-theme", theme);
        applyTheme(theme);
    });
}

applyTheme(currentTheme);

// Math game
const mathGame = document.querySelector(".math-game");

if (mathGame) {
    const operationPicker = document.querySelector("#operation-picker");
    const gamePanel = document.querySelector("#game-panel");
    const gameStats = document.querySelector(".game-stats");
    const questionBox = document.querySelector(".question-box");
    const answerForm = document.querySelector("#answer-form");
    const answerInput = document.querySelector("#answer-input");
    const checkButton = answerForm.querySelector("button");
    const questionElement = document.querySelector("#question");
    const operationName = document.querySelector("#operation-name");
    const feedback = document.querySelector("#answer-feedback");
    const scoreElement = document.querySelector("#score");
    const questionCountElement = document.querySelector("#question-count");
    const streakElement = document.querySelector("#streak");
    const finishButton = document.querySelector("#finish-game");
    const changeButton = document.querySelector("#change-operation");
    const gameResults = document.querySelector("#game-results");

    const operations = {
        "+": { name: "Addition", symbol: "+" },
        "-": { name: "Subtraction", symbol: "−" },
        "*": { name: "Multiplication", symbol: "×" },
        "/": { name: "Division", symbol: "÷" }
    };

    let operation = "";
    let correctAnswer = 0;
    let score = 0;
    let streak = 0;
    let questionCount = 1;
    let answered = 0;
    let correct = 0;
    let isAnswered = false;
    let nextQuestionTimer;

    const randomNumber = (min, max) =>
        Math.floor(Math.random() * (max - min )) + min;

    const showQuestion = () => {
        let left = randomNumber(1, 13);
        let right = randomNumber(1, 13);

        if (operation === "-") {
            if (left > right) {
                //nieko nedarom, nes left jau didesnis už right
            } else {
                let temp = left;
                left = right;
                right = temp;
            }
            correctAnswer = left - right;
        } else if (operation === "*") {
            correctAnswer = left * right;
        } else if (operation === "/") {
            right = randomNumber(2, 12);
            correctAnswer = randomNumber(2, 12);
            left = right * correctAnswer;
        } else {
            correctAnswer = left + right;
        }
        operationName.textContent = operations[operation].name;
        questionElement.textContent =
            `${left} ${operations[operation].symbol} ${right} = ?`;
       
    };

    const clearAnswerTimer = () => {
        window.clearTimeout(nextQuestionTimer);
    };

    const resetGameScreen = () => {
        gameStats.hidden = false;
        questionBox.hidden = false;
        finishButton.hidden = false;
        gameResults.hidden = true;
        answerInput.disabled = false;
        answerInput.readOnly = false;
        checkButton.disabled = false;
        feedback.textContent = "";
        feedback.className = "answer-feedback";
    };

    document.querySelectorAll(".operation-card").forEach((button) => {
        button.addEventListener("click", () => {
            clearAnswerTimer();
            operation = button.dataset.operation;
            score = 0;
            streak = 0;
            questionCount = 1;
            answered = 0;
            correct = 0;
            isAnswered = false;

            scoreElement.textContent = "0";
            streakElement.textContent = "0";
            questionCountElement.textContent = "1";
            answerInput.value = "";
            resetGameScreen();
            operationPicker.hidden = true;
            gamePanel.hidden = false;
            showQuestion();
            answerInput.focus();
        });
    });

    answerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (isAnswered) {
            return;
        }

        if (answerInput.value.trim() === "") {
            feedback.textContent = "Enter an answer first.";
            feedback.className = "answer-feedback incorrect";
            answerInput.focus();
            return;
        }

        const userAnswer = Number(answerInput.value);
        answered += 1;

        if (userAnswer === correctAnswer) {
            score += 10;
            streak += 1;
            correct += 1;
            feedback.textContent = `Your answer: ${userAnswer} - Correct!`;
            feedback.className = "answer-feedback correct";
        } else {
            streak = 0;
            feedback.textContent =
                `Your answer: ${userAnswer} - Incorrect. The answer is ${correctAnswer}.`;
            feedback.className = "answer-feedback incorrect";
        }

        scoreElement.textContent = String(score);
        streakElement.textContent = String(streak);
        isAnswered = true;
        answerInput.readOnly = true;
        checkButton.disabled = true;

        nextQuestionTimer = window.setTimeout(() => {
            questionCount += 1;
            questionCountElement.textContent = String(questionCount);
            isAnswered = false;
            answerInput.value = "";
            answerInput.readOnly = false;
            checkButton.disabled = false;
            feedback.textContent = "";
            feedback.className = "answer-feedback";
            showQuestion();
            answerInput.focus();
        }, 700);
    });

    finishButton.addEventListener("click", () => {
        clearAnswerTimer();
        document.querySelector("#answered-total").textContent = String(answered);
        document.querySelector("#correct-total").textContent = String(correct);
        document.querySelector("#incorrect-total").textContent = String(answered - correct);
        gameStats.hidden = true;
        questionBox.hidden = true;
        finishButton.hidden = true;
        gameResults.hidden = false;
        answerInput.disabled = true;
        checkButton.disabled = true;
    });

    changeButton.addEventListener("click", () => {
        clearAnswerTimer();
        gamePanel.hidden = true;
        operationPicker.hidden = false;
        isAnswered = false;
        checkButton.textContent = "Check";
        resetGameScreen();
    });
}
