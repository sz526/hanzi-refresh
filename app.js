let currentQuestionIndex = 0;
let score = 0;
const lesson = {
    title: "放假了",

/*     characters: [
        "帮",
        "点",
        "务",
        "活",
        "快",
        "乐",   
    ], */
   questions: [
        {
            char: "帮",
            correct: "bāng",
            options: ["bāng", "diǎn", "huó", "kuài"]
        },
        {
            char: "点",
            correct: "diǎn",
            options: ["bāng", "diǎn", "huó", "kuài"]
        }
    ]
};

const container =
    document.getElementById("characters");

/* lesson.characters.forEach(char => {

    const div =
        document.createElement("div");

    div.className = "char";

    div.textContent = char;

    container.appendChild(div);

});
*/
lesson.questions.forEach(question => {

    const div =
        document.createElement("div");

    div.className = "char";

    div.textContent = question.char;

    container.appendChild(div);

});

const startBtn =
    document.getElementById("startBtn");

startBtn.addEventListener("click", startQuiz);

/* function startQuiz() {

    const quizContainer =
        document.getElementById("quiz-container");

    quizContainer.innerHTML = `
        <h2>帮</h2>

        <button>bāng</button>
        <button>diǎn</button>
        <button>huó</button>
        <button>kuài</button>
    `; */
    //function startQuiz() {
    /* function renderQuestion() {
    const question =
        lesson.questions[currentQuestionIndex];

    const quizContainer =
        document.getElementById("quiz-container");

    quizContainer.innerHTML = `
        <h2>${question.char}</h2>

        ${question.options.map(option => `
           <button onclick="nextQuestion()">${option}</button>
        `).join("")}
    `;
} */
function renderQuestion() {

    const question = lesson.questions[currentQuestionIndex];

    const quizContainer =
        document.getElementById("quiz-container");

    quizContainer.innerHTML = `
        <p>第 ${currentQuestionIndex + 1} / ${lesson.questions.length} 题</p>

        <h2>${question.char}</h2>

        ${question.options.map(option => `
            <button class="answer-btn">
                ${option}
            </button>
        `).join("")}
    `;

    const buttons =
        quizContainer.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(button.textContent.trim()); // 点击某个答案按钮，就把按钮上的文字传给 checkAnswer()。
        });
    });
}
function startQuiz() {

    currentQuestionIndex = 0;
    score = 0;
    renderQuestion();
}
function nextQuestion() {

    currentQuestionIndex++;

   // renderQuestion();
    if (currentQuestionIndex < lesson.questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}
function checkAnswer(selectedAnswer) {

    const question = lesson.questions[currentQuestionIndex];

    if (selectedAnswer === question.correct) {
        score++;
        console.log("回答正确！");
    } else {
        console.log("回答错误！");
    }

    nextQuestion();
}
function showResult() {

    const quizContainer =
        document.getElementById("quiz-container");

    quizContainer.innerHTML = `
        <h2>复习完成！🎉</h2>

        <p>答对 ${score} / ${lesson.questions.length} 题</p>

        <button id="retryBtn">再练一次</button>
    `;

    document.getElementById("retryBtn")
        .addEventListener("click", startQuiz);
}