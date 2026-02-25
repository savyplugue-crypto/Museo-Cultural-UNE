
// ===== Registro con memoria =====
let contador = localStorage.getItem("contador") || 0;
contador = parseInt(contador);

let contadorTexto = document.getElementById("contador");
contadorTexto.textContent = contador;

let lista = document.getElementById("lista");

let visitas = JSON.parse(localStorage.getItem("visitas")) || [];

visitas.forEach(nombre => {
    let li = document.createElement("li");
    li.textContent = "👤 " + nombre;
    lista.appendChild(li);
});

document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    let nombre = document.getElementById("nombre").value;

    if(nombre !== ""){
        visitas.push(nombre);
        localStorage.setItem("visitas", JSON.stringify(visitas));

        contador++;
        localStorage.setItem("contador", contador);

        contadorTexto.textContent = contador;

        let li = document.createElement("li");
        li.textContent = "👤 " + nombre;
        lista.appendChild(li);

        document.getElementById("nombre").value = "";
    }
    
    document.addEventListener("DOMContentLoaded", funcion(){
        let form =Document.getElementById("contactoForm");
        let memsaje = document.getElementById("mensajeConfirmacion");
        if(form){
            form.addEventListener("submit",fincion(e){
                e.preventDefault();
                mensaje.textContent = "✅ Mensaje enviado correctamente. Gracias por contactarnos.";
        });
    }
            })
        })


