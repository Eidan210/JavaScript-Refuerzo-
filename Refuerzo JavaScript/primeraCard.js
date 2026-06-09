const btn = document.getElementById('btn-ejercicio');

function getRandomColor() {
  const colors = ['#a7e41c', '#1500ff', '#0bb442', '#ff3300', '#0c5a20', '#ffcc00', '#ff69b4', '#00d4ff', '#8a2be2', '#ff8c00'];
  return colors [Math.floor(Math.random() * colors.length)];
}

btn.addEventListener('click', () => {
  document.body.style.backgroundColor = getRandomColor();
  document.body.style.color = '#fff';
  document.body.style.transition = 'background-color 0.4s ease';
});
