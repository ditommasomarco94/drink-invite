const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");

let count = 0;

function yes() {
  result.innerHTML = "Perfetto 🍷 allora si va!";
}

noBtn.addEventListener("mouseover", () => {
  if (count < 3) {
    noBtn.style.left = Math.random() * 80 + "px";
    count++;
  } else {
    noBtn.innerText = "sei sicura? 🥺";
  }
});
