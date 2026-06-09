document.addEventListener("DOMContentLoaded", () => {
  const inputSegundos = document.getElementById("segundos-input");
  const btnComenzar = document.getElementById("btn-comenzar");
  const displayTiempo = document.getElementById("tiempo-pantalla");
  const contenedorTimer = document.getElementById("contenedor-timer");
  
  let temporizadorId = null;

  btnComenzar.addEventListener("click", () => {

    let segundosRestantes = parseInt(inputSegundos.value);

    if (isNaN(segundosRestantes) || segundosRestantes <= 0) {
      alert("Por favor, introduce un número de segundos válido y mayor a cero.");
      return;
    }

    clearInterval(temporizadorId);

    contenedorTimer.classList.remove("alerta-expirado");
    displayTiempo.textContent = `${segundosRestantes}s`;

    temporizadorId = setInterval(() => {
      segundosRestantes--;
      displayTiempo.textContent = `${segundosRestantes}s`;


      if (segundosRestantes <= 0) {
        clearInterval(temporizadorId);
        displayTiempo.textContent = "¡Tiempo cumplido!";
        contenedorTimer.classList.add("alerta-expirado"); 
      }
    }, 1000);
  });
});