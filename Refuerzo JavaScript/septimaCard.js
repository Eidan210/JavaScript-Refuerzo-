
const tarjetasData = [
    { id: "01", titulo: "Manipulación del DOM", temas: "querySelector, classList y manejo de nodos estructurales." },
    { id: "02", titulo: "Web Storage API", temas: "Uso de localStorage y sessionStorage para persistencia de datos." },
    { id: "03", titulo: "Template Literals", temas: "Inyección dinámica de HTML estructurado mediante strings de JS." },
    { id: "04", titulo: "Event Listener", temas: "Captura de interacciones de usuario mediante flujos asíncronos nativos." }
];


const userContainer = document.getElementById('users-container');

if (userContainer) {
    userContainer.innerHTML = tarjetasData.map(tarjeta => `
        <article class="card">
            <div class="card-number">#${tarjeta.id}</div>
            <h2 class="card-title">${tarjeta.titulo}</h2>
            <p class="card-topics"><span class="topics-label">Temas:</span> ${tarjeta.temas}</p>
            <button class="btn-ejercicio">Ver contenido</button>
        </article>
    `).join('');
}

const btnTheme = document.getElementById('btn-theme');
const body = document.body;

const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    btnTheme.textContent = '☀️ Modo Claro';
}

btnTheme.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        btnTheme.textContent = '☀️ Modo Claro';
    } else {
        localStorage.setItem('theme', 'light');
        btnTheme.textContent = '🌙 Modo Oscuro';
    }
});