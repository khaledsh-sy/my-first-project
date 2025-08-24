let score = 0;
let answeredQuestions = 0;

const buttons = document.querySelectorAll(".quiz-button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const parent = button.parentElement.parentElement; // <ul>

    
    if (parent.classList.contains("answered")) return;

    answeredQuestions++;
    parent.classList.add("answered");

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      score++;
    } else {
      button.classList.add("wrong");
     
      const correctBtn = parent.querySelector("[data-correct='true']");
      if (correctBtn) correctBtn.classList.add("correct");
    }

   
    const allBtns = parent.querySelectorAll("button");
    allBtns.forEach(btn => btn.disabled = true);

   
    document.getElementById("score-value").textContent = score;

   
    if (answeredQuestions === document.querySelectorAll("ul").length) {
      let message = "";
      if (score < 5) {
        message = "❌ Fail";
      } else if (score >= 5 && score <= 7) {
        message = "👍 You are good";
      } else if (score > 7) {
        message = "🎉 Great! You have good knowledge";
      }
      document.getElementById("message").textContent = message;
    }
  });
});
