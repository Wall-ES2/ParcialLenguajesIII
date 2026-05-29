let formularioValido = false;

const mostrarError = (idElemento, mensaje) => {
    const contenedorError = document.getElementById(idElemento);
    contenedorError.innerHTML = mensaje;
    contenedorError.classList.remove('d-none');
    contenedorError.classList.add('d-block');
};

const limpiarMsj = () => { 
    document.getElementById('mensajeDeExito').innerHTML = "";

    const contenedorPreguntas = document.getElementById('resultadoPreguntas');
    contenedorPreguntas.classList.remove('d-block');
    contenedorPreguntas.classList.add('d-none');

    const errores = document.querySelectorAll('.text-danger:not(#resultadoPreguntas p)');
    errores.forEach(error => {
        error.innerHTML = "";
        error.classList.remove('d-block');
        error.classList.add('d-none');
    });
};

const validarNombre = (nombre) => { 
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (nombre.length < 3 || !regexLetras.test(nombre)) {
        mostrarError('errorNombre', "Debe contener solo letras y un minimo de 3 caracteres.");
        return false;
    }
    return true;
};

const validarDni = (dni) => {
    if (dni.length !== 8 || isNaN(dni)) {
        mostrarError('errorDNI', "El DNI debe contener 8 digitos numericos.");
        return false;
    }
    return true;
};

const validarFecha = (fechaString) => {
    if (!fechaString) {
        mostrarError('errorFechaNac', "Por favor, seleccione una fecha de nacimiento.");
        return false;
    }

    const fechaNacimiento = new Date(fechaString);
    const fechaActual = new Date();
    
    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    const diferenciaMeses = fechaActual.getMonth() - fechaNacimiento.getMonth();
    
    if (diferenciaMeses < 0 || (diferenciaMeses === 0 && fechaActual.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    if (edad < 18) {
        mostrarError('errorFechaNac', "Debe ser mayor de 18 anos.");
        return false;
    }
    return true;
};

document.getElementById('botonEnviar').addEventListener('click', () => {
    const nombre = document.getElementById('nombre').value.trim();
    const dni = document.getElementById('dni').value.trim();
    const fechaNac = document.getElementById('fechaNacimiento').value;

    limpiarMsj();

    const nombreEsValido = validarNombre(nombre);
    const dniEsValido = validarDni(dni);
    const fechaEsValida = validarFecha(fechaNac);

    if (nombreEsValido && dniEsValido && fechaEsValida) {
        document.getElementById('mensajeDeExito').innerHTML = "Formulario validado con exito!";
        formularioValido = true;
    } else {
        formularioValido = false;
    }
});

document.getElementById('botonPreguntas').addEventListener('click', () => {
    const contenedor = document.getElementById('resultadoPreguntas');
    
    if (!formularioValido) {
        contenedor.innerHTML = "<p class='text-danger mb-0 text-center'>Completa y envia el formulario primero.</p>";
        contenedor.classList.remove('d-none');
        contenedor.classList.add('d-block');
        return;
    }

    let htmlRespuestas = "<h5 class='mb-3 border-bottom'>Respuestas Progresivas:</h5><ul class='list-unstyled'>";
    const preguntas = [
        "Cual es tu nacionalidad?",
        "Cual es tu nivel de conocimiento en programacion? (Basico / Intermedio / Avanzado)",
        "Por que elegiste esta carrera?"
    ];

    for (let i = 0; i < preguntas.length; i++) {
        let respuesta = prompt(preguntas[i]);
        if (respuesta === null || respuesta.trim() === "") {
            htmlRespuestas += `<li class='mb-2'><strong>Pregunta ${i + 1}:</strong> <span class='text-muted'>No respondio.</span></li>`;
        } else {
            htmlRespuestas += `<li class='mb-2'><strong>Pregunta ${i + 1}:</strong> ${respuesta.trim()}</li>`;
        }
    }
    htmlRespuestas += "</ul>";
    
    contenedor.innerHTML = htmlRespuestas;
    contenedor.classList.remove('d-none');
    contenedor.classList.add('d-block');
});