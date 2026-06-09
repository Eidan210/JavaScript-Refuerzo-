document.addEventListener("DOMContentLoaded", () => {

  const productos = [
    { id: 1, nombre: "Teclado Mecánico RGB", desc: "Interruptores ópticos lineales, distribución ISO española y retroiluminación configurable." },
    { id: 2, nombre: "Ratón Ergonómico Inalámbrico", desc: "Sensor de alta precisión de 16000 DPI con batería recargable de larga duración." },
    { id: 3, nombre: "Monitor Gaming 27", desc: "Panel IPS con tasa de refresco de 144Hz y tiempo de respuesta ultra rápido de 1ms." },
    { id: 4, nombre: "Auriculares de Alta Fidelidad", desc: "Cancelación activa de ruido híbrida y almohadillas viscoelásticas premium." }
  ];

  const container = document.getElementById("products-container");

  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];


  productos.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";

    const esFavorito = favoritos.includes(prod.id);
    if (esFavorito) {
      card.classList.add("favorito");
    }

    card.innerHTML = `
      <span class="card-number">ID: ${prod.id}</span>
      <h3 class="card-title">${prod.nombre}</h3>
      <p class="card-topics">${prod.desc}</p>
      <button class="btn-ejercicio btn-fav" data-id="${prod.id}">
        ${esFavorito ? "★ Quitar Favorito" : "☆ Añadir a Favoritos"}
      </button>
    `;
    
    container.appendChild(card);
  });

  container.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-fav")) {
      const boton = e.target;
      const card = boton.closest(".card");
      const productoId = parseInt(boton.getAttribute("data-id"));

      if (favoritos.includes(productoId)) {
 
        favoritos = favoritos.filter(id => id !== productoId);
        card.classList.remove("favorito");
        boton.textContent = "☆ Añadir a Favoritos";
      } else {
        
        favoritos.push(productoId);
        card.classList.add("favorito");
        boton.textContent = "★ Quitar Favorito";
      }

      localStorage.setItem("favoritos", JSON.stringify(favoritos));
    }
  });
});