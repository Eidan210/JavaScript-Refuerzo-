document.addEventListener("DOMContentLoaded", () => {

  const lenguajes = [
    "JavaScript", "Java", "Python", "PHP", "C++", "C#", 
    "Ruby", "Rust", "Go", "Swift", "Kotlin", "TypeScript", 
    "SQL", "HTML", "CSS", "Scala", "R", "Dart","Pseint","N8N"
  ];

  const inputBuscador = document.getElementById("buscador-input");
  const menuSugerencias = document.getElementById("sugerencias-menu");


  inputBuscador.addEventListener("input", (e) => {
    const textoUsuario = e.target.value.trim().toLowerCase();
    

    menuSugerencias.innerHTML = "";

    if (textoUsuario === "") {
      menuSugerencias.style.display = "none";
      return;
    }


    const coincidencias = lenguajes.filter(lenguaje => 
      lenguaje.toLowerCase().includes(textoUsuario)
    );

    if (coincidencias.length === 0) {
      menuSugerencias.style.display = "none";
      return;
    }

    coincidencias.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;


      li.addEventListener("click", () => {
        inputBuscador.value = item;        
        menuSugerencias.innerHTML = "";   
        menuSugerencias.style.display = "none"; 
      });

      menuSugerencias.appendChild(li);
    });


    menuSugerencias.style.display = "block";
  });


  document.addEventListener("click", (e) => {
    if (e.target !== inputBuscador && e.target !== menuSugerencias) {
      menuSugerencias.innerHTML = "";
      menuSugerencias.style.display = "none";
    }
  });
});