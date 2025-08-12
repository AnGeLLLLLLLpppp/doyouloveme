const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const questionContainer = document.querySelector(".question-container");
const resultContainer = document.getElementById("result-container");

// Make No button run away on hover
noBtn.addEventListener("mouseover", () => {
    const newX = Math.floor(Math.random() * (window.innerWidth - noBtn.offsetWidth));
    const newY = Math.floor(Math.random() * (window.innerHeight - noBtn.offsetHeight));
    noBtn.style.position = "absolute";
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
});

// Show result when Yes is clicked
yesBtn.addEventListener("click", () => {
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
});