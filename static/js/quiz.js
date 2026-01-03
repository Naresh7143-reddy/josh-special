document.addEventListener("DOMContentLoaded", () => {

  const questionEl = document.getElementById("question");
  const input = document.getElementById("answerInput");
  const button = document.getElementById("nextBtn");
  const error = document.getElementById("error");

  const quiz = [
    {
      question: "1. When was our first meet? 💫",
      answer: "19-05-2023"
    },
    {
      question: "2. When was our first kiss? 💋",
      answer: "13-07-2024"
    },
    {
      question: "3. When was our first hug? 🤍",
      answer: "14-10-2024"
    }
  ];

  let index = 0;

  function loadQuestion() {
    questionEl.textContent = quiz[index].question;
    input.value = "";
    error.textContent = "";
    input.focus();
  }

  loadQuestion();

  button.addEventListener("click", () => {
    const userAnswer = input.value.trim();

    if (userAnswer === quiz[index].answer) {
      index++;

      if (index === quiz.length) {
        // ALL CORRECT → LETTER PAGE
        window.location.href = "/letter/";
      } else {
        loadQuestion();
      }
    } else {
      error.textContent = "That doesn’t feel right… try again 💔";
    }
  });

});
