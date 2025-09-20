let yourName = document.getElementById("your-name");
let friendName = document.getElementById("friend-name");
let submitBTN = document.getElementById("submit-btn");
let showScore = document.getElementById("show-score");

submitBTN.addEventListener("click", () => {
  if (yourName.value !== "" && friendName.value !== "") {
    showScore.innerHTML = "";

    let randomVal = Math.round(Math.random() * 100);
    let score = document.createElement("h3");
    let para = document.createElement("p");

    if (randomVal > 80) {
      para.textContent = "Best Friends";
    } else if (randomVal > 60) {
      para.textContent = "Good Friends";
    } else if (randomVal > 45) {
      para.textContent = "Just Friends";
    } else {
      para.textContent = "Stranger";
    }

    score.textContent =
      "Friendship score of " +
      yourName.value +
      " And " +
      friendName.value +
      " are: " +
      randomVal +
      "%";

    showScore.appendChild(score);
    showScore.appendChild(para);
  }
});
