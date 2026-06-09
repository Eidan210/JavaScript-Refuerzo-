const miniaturas = document.getElementById('miniaturas');
const principal = document.getElementById('principal');

miniaturas.addEventListener('click', (e) => {
    if (e.target.classList.contains('miniatura')) {
        principal.src = e.target.dataset.full;

        document.querySelector('.miniatura.activa').classList.remove('activa');
        e.target.classList.add('activa');
    }
});
