const questions = [

{
    question: "What are you looking for?",
    answers: [
        "Serious relationship ❤️",
        "Casual dating 😏",
        "Just having fun 🔥"
    ]
},

{
    question: "Which personality attracts you most?",
    answers: [
        "Romantic ❤️",
        "Confident 😏",
        "Adventurous 🔥"
    ]
},

{
    question: "What's most important?",
    answers: [
        "Looks",
        "Chemistry",
        "Conversation"
    ]
},

{
    question: "How do you prefer meeting women?",
    answers: [
        "Dating Apps",
        "Video Chat",
        "Social Media"
    ]
},

{
    question: "Which type do you prefer?",
    answers: [
        "Blonde 👱",
        "Brunette 🤎",
        "Fitness Queen 💪"
    ]
}

];

let currentQuestion = 0;
let userAnswers = [];

showQuestion();

function showQuestion(){

    document.getElementById("question").innerText =
    questions[currentQuestion].question;

    document.getElementById("progress").innerText =
    `Question ${currentQuestion + 1} of ${questions.length}`;

    let percent =
    ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-bar").style.width =
    percent + "%";

    let html = "";

    questions[currentQuestion].answers.forEach(answer => {

        html += `
        <button onclick="selectAnswer('${answer}')">
            ${answer}
        </button>
        `;

    });

    document.getElementById("answers").innerHTML = html;
}

function selectAnswer(answer){

    userAnswers.push(answer);

    currentQuestion++;

    if(currentQuestion < questions.length){

        showQuestion();

    } else {

        localStorage.setItem(
            "answers",
            JSON.stringify(userAnswers)
        );

        window.location.href = "results.html";
    }
}