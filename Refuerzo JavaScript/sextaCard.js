document.addEventListener("DOMContentLoaded", () => {
  const usuarios = [
    { nombre: "Ana Gómez", rol: "Frontend Developer", bio: "Apasionada por crear interfaces de usuario interactivas, limpias y accesibles usando React y CSS moderno." },
    { nombre: "Luis Pérez", rol: "Backend Developer", bio: "Especialista en arquitectura de servidores, optimización de consultas y desarrollo de APIs robustas con Node.js." },
    { nombre: "Carlos Ruiz", rol: "UI/UX Designer", bio: "Dedicado a transformar ideas complejas en diseños visuales intuitivos y flujos de usuario altamente eficientes." },
    { nombre: "Marta Díaz", rol: "Product Manager", bio: "Líder de equipos multidisciplinarios enfocada en la entrega continua de valor mediante metodologías ágiles." },
    { nombre: "Sofía Castro", rol: "DevOps Engineer", bio: "Entusiasta de la automatización, la infraestructura como código y la optimización de pipelines de CI/CD." }
  ];

  const container = document.getElementById("users-container");

  usuarios.forEach((user, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const numeroTarjeta = String(index + 1).padStart(2, '0');

    card.innerHTML = `
      <span class="card-number">${numeroTarjeta}</span>
      <h3 class="card-title">${user.nombre}</h3>
      <p class="card-topics">
        <span class="topics-label">Rol:</span> ${user.rol}<br><br>
        ${user.bio}
      </p>
      <button class="btn-ejercicio" onclick="alert('Conectando con ${user.nombre}...')">Ver Perfil →</button>
    `;

    container.appendChild(card);
  });
});