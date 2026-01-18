const adviceNumber = document.getElementById("advice-number");
const adviceText = document.getElementById("advice-text");
const button = document.getElementById("generate-btn");

function getAdvice() {
  fetch("https://api.adviceslip.com/advice")
    .then(res => res.json())
    .then(data => {
      adviceNumber.textContent = data.slip.id;
      adviceText.textContent = `"${data.slip.advice}"`;
    });
}

getAdvice();
button.addEventListener("click", getAdvice);
