const display = document.querySelector('.display');
const btnRestar = document.getElementById('restar');
const btnSumar = document.getElementById('sumar');
const btnReiniciar = document.getElementById('reiniciar');

let contador = 0;

function actualizarDisplay() {
  display.innerHTML = contador;
}

btnRestar.addEventListener('click', () => {
  contador--;
  actualizarDisplay();
});

btnSumar.addEventListener('click', () => {
  contador++;
  actualizarDisplay();
});

btnReiniciar.addEventListener("click",()=>{
  contador=0;
  actualizarDisplay();
})
