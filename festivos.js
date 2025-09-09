function vacaciones(){
    let boton1 = document.createElement("button");
    boton1.innerText = "Botón 1";
    boton1.onclick = function() { alert("Presionaste Botón 1"); };

    // Crear botón 2
    let boton2 = document.createElement("button");
    boton2.innerText = "Botón 2";
    boton2.onclick = function() { alert("Presionaste Botón 2"); };
}