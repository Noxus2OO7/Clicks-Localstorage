const Btn = document.getElementById("boton");
const contador = document.getElementById("contador");
const btnReset = document.getElementById("reset");


let clicks = localStorage.getItem("clicks") || 0;
contador.textContent = clicks;

Btn.addEventListener("click", function() {
  clicks = parseInt(localStorage.getItem("clicks") || 0) + 1;
  localStorage.setItem("clicks", clicks);
  contador.textContent = clicks;
});

btnReset.addEventListener("click", function() {
  localStorage.removeItem("clicks");
  contador.textContent = 0;
});