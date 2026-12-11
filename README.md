<div align="center">

<a href="https://eidan210.github.io/portafolio-junior/">
  <img src="docs/assets/banner.svg" alt="Refuerzo de JavaScript" width="100%"/>
</a>

<br/>

![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-A16207?style=for-the-badge&logo=javascript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-A16207?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-A16207?style=for-the-badge&logo=css&logoColor=white)
![localStorage](https://img.shields.io/badge/persistencia-localStorage-A16207?style=for-the-badge)

**Diez ejercicios interactivos en JavaScript puro.**<br/>
DOM, eventos, delegación, temporizadores y localStorage.

[El problema](#el-problema) ·
[Tecnologías](#tecnologías) ·
[Funciones clave](#funciones-clave) ·
[Evidencias](#evidencias) ·
[Instalación y uso](#instalación-y-uso) ·
[Aprendizajes](#aprendizajes)

</div>

---

## Sobre el proyecto

Colección de 10 ejercicios interactivos en **JavaScript puro** para repasar manipulación del DOM, eventos, delegación, temporizadores y persistencia con **localStorage**. Cada ejercicio es una página independiente, enlazada desde un índice común.

![Índice con los 10 ejercicios](docs/indice.webp)

## El problema

Los conceptos del DOM se olvidan si solo se leen. Este repositorio los fija con ejercicios cortos: cada uno aísla una técnica concreta (un tipo de evento, la delegación, `setInterval`, `localStorage`) en una interfaz pequeña que se puede probar al instante.

## Tecnologías

| Tecnología | Para qué se usa |
| :--- | :--- |
| **JavaScript (Vanilla)** | Eventos (`click`, `input`), delegación con `event.target`, `createElement`, `filter`, `setInterval`/`clearInterval`. |
| **localStorage** | Preferencia de tema y lista de favoritos que sobreviven a la recarga. |
| **HTML5 y CSS3** | Una página por ejercicio con estilos propios y la fuente Inter. |

## Funciones clave

<img src="docs/assets/features.svg" alt="DOM, eventos, temporizadores y localStorage en 10 ejercicios" width="100%"/>

<details>
<summary><b>Ver los 10 ejercicios</b></summary>

| # | Ejercicio | Qué hace | Técnica |
| :-: | :--- | :--- | :--- |
| 01 | Cambiador de fondo | Cambia el fondo a un color al azar de una paleta de 10, con transición. | `click`, `Math.random()`, estilos en línea |
| 02 | Contador | Incrementa, decrementa y reinicia un número. | `querySelector`, `getElementById`, `innerHTML` |
| 03 | Validación de formulario | Al pulsar *Validar*, marca el campo en verde o rojo según tenga al menos 8 caracteres y muestra el mensaje correspondiente. | `click`, `classList`, condicionales |
| 04 | Filtrado de lista | Oculta en vivo los elementos que no coinciden con el texto escrito. | `input`, `toLowerCase()`, `includes()`, `style.display` |
| 05 | Galería | Cambia la imagen principal al pulsar una miniatura, con un solo listener en el contenedor. | Delegación de eventos, `data-*` |
| 06 | Generador de tarjetas | Crea una tarjeta por cada objeto de un array de 5 perfiles. | `createElement`, template literals |
| 07 | Modo oscuro persistente | Alterna tema claro/oscuro y recuerda la elección al recargar. | `classList.toggle`, `localStorage` |
| 08 | Lista de favoritos | Marca productos como favoritos y los conserva entre visitas. | Delegación, `JSON.stringify`/`parse`, `localStorage` |
| 09 | Cronómetro regresivo | Cuenta atrás desde los segundos indicados y muestra "¡Tiempo cumplido!" al llegar a cero. | `setInterval`, `clearInterval` |
| 10 | Autocompletado | Sugiere lenguajes de programación mientras se escribe y rellena el campo al elegir uno. | `input`, `filter()`, elementos dinámicos |

</details>

## Evidencias

| Autocompletado (10) | Favoritos persistentes (08) |
| :---: | :---: |
| ![Autocompletado de lenguajes](docs/autocompletado.webp) | ![Lista de favoritos](docs/favoritos.webp) |

| Modo oscuro (07) | Cronómetro regresivo (09) |
| :---: | :---: |
| ![Modo oscuro activado](docs/modo-oscuro.webp) | ![Cuenta atrás en marcha](docs/cronometro.webp) |

## Instalación y uso

Sin dependencias ni instalación:

```bash
git clone https://github.com/Eidan210/JavaScript-Refuerzo-.git
cd JavaScript-Refuerzo-
```

Abre `Refuerzo JavaScript/index.html` en el navegador (o con **Live Server**) y entra a cada ejercicio con **Ver ejercicio**.

```text
Refuerzo JavaScript/
├── index.html                  # Índice con las 10 tarjetas
├── primerCard.html … decimaCard.html
├── primeraCard.js … decimaCard.js
└── styles.css, styles1.css … styles10.css
```

## Aprendizajes

- **Elegir el evento adecuado:** `click` para acciones explícitas e `input` para reaccionar mientras el usuario escribe.
- **Delegación de eventos:** un único listener en el contenedor, con `event.target` y atributos `data-*`, en lugar de uno por elemento.
- **Generar interfaz desde datos:** arrays de objetos convertidos en tarjetas con `createElement` y template literals.
- **Persistir estado en el navegador** con `localStorage`, serializando con `JSON.stringify` y recuperando con `JSON.parse`.
- **Controlar el tiempo** con `setInterval` y limpiarlo siempre con `clearInterval`.

<div align="center">
<br/>
<sub>Desarrollado por <b>Eidan Alexander Carreño</b> (<a href="https://github.com/Eidan210">@Eidan210</a>) · Campuslands · <a href="https://eidan210.github.io/portafolio-junior/">Ver mi portafolio</a></sub>
</div>
