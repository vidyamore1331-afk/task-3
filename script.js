
const quizData = [
  {
    type: "single",
    question: "Which HTML tag is used for the largest heading?",
    options: ["h1", "h3", "h6", "p"],
    answer: "h1"
  },
  {
    type: "multi",
    question: "Which of the following are programming languages?",
    options: ["Python", "HTML", "CSS", "Java"],
    answer: ["Python", "Java"]
  },
  {
    type: "fill",
    question: "Fill in the blank: CSS stands for ______ Style Sheets.",
    answer: "Cascading"
  }
];

const quizContainer = document.getElementById("quiz");
const submitBtn = document.getElementById("submit");
const resultContainer = document.getElementById("result");

function loadQuiz() {
  quizContainer.innerHTML = "";

  quizData.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question");

    const questionText = document.createElement("h3");
    questionText.innerText = `${index + 1}. ${q.question}`;
    questionDiv.appendChild(questionText);

    const optionsDiv = document.createElement("div");
    optionsDiv.classList.add("options");

    if (q.type === "single") {
      q.options.forEach(option => {
        optionsDiv.innerHTML += `
          <label>
            <input type="radio" name="q${index}" value="${option}"> ${option}
          </label>`;
      });
    } else if (q.type === "multi") {
      q.options.forEach(option => {
        optionsDiv.innerHTML += `
          <label>
            <input type="checkbox" name="q${index}" value="${option}"> ${option}
          </label>`;
      });
    } else if (q.type === "fill") {
      optionsDiv.innerHTML += `<input type="text" name="q${index}" placeholder="Your answer here...">`;
    }

    questionDiv.appendChild(optionsDiv);
    quizContainer.appendChild(questionDiv);
  });
}

function getAnswers() {
  let score = 0;

  quizData.forEach((q, index) => {
    if (q.type === "single") {
      const selected = document.querySelector(`input[name="q${index}"]:checked`);
      if (selected && selected.value === q.answer) score++;
    } 
    else if (q.type === "multi") {
      const selected = [...document.querySelectorAll(`input[name="q${index}"]:checked`)].map(el => el.value);
      if (selected.length === q.answer.length && selected.every(val => q.answer.includes(val))) {
        score++;
      }
    } 
    else if (q.type === "fill") {
      const input = document.querySelector(`input[name="q${index}"]`).value.trim();
      if (input.toLowerCase() === q.answer.toLowerCase()) score++;
    }
  });

  return score;
}

submitBtn.addEventListener("click", () => {
  const score = getAnswers();
  resultContainer.innerText = `You scored ${score} out of ${quizData.length}! 🎉`;
});

loadQuiz();
