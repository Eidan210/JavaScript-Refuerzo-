const buscador = document.getElementById('buscador');
const items = document.querySelectorAll('#lista li');

buscador.addEventListener('input', () => {
    const texto = buscador.value.toLowerCase();

    items.forEach((item) => {
        if (item.textContent.toLowerCase().includes(texto)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});
