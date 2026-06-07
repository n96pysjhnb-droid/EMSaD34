const formulario = document.getElementById("Formulario");

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    //paso 3:capturar los campos escritos en nuestro formulario.
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const apellidos = document.getElementById("apellidos").value;
    const asunto = document.getElementById("asunto").value;
    const mensaje = document.getElementById("mensaje").value;

    if(nombre.length < 3){
        alert("El nombre debe tener al menos 3 caracteres");
        return;
    }

    if(!correo.includes("@") || !correo.includes(".")){
        alert("El correo no es válido");
        return;
    }

    if(apellidos.length < 15){
        alert("El apellido debe tener mínimo solo 15 caracteres");
        return;
    }

    if(asunto === ""){
        alert("El asunto no puede estar vacío");
        return;
    }

    if(mensaje.length < 40){
        alert("El mensaje debe tener al menos 40 caracteres");
        return;
    }

//Si todo está correcto
alert("Formulario enviado correctamente");

formulario.submit();
})

