let count = 0;
let progress = document.querySelector(".progress");
let seconds = 5;
let sI = setInterval(() => {
  if (count <= 99) {
    count++;
    progress.style.width = `${count}%`;
    document.getElementById("percentText").textContent = `${count}%`;
  } else {
    document.querySelector("h1").textContent = "Downloaded";
    clearInterval(sI);
  }
}, (seconds * 1000) / 100);
