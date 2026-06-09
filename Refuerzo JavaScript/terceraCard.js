const nombreInput = document.getElementById('nombre');
const validarBtn = document.getElementById('validar');

validarBtn.addEventListener('click', () => {
    if(nombreInput.value.length < 8){
        nombreInput.style.border = '2px solid red';
        document.getElementById('oculto').classList.remove('oculto');
        document.getElementById('valido').classList.add('oculto');
    }else{
        nombreInput.style.border = '2px solid green';
        document.getElementById('valido').classList.remove('oculto');
        document.getElementById('oculto').classList.add('oculto');
    }
});