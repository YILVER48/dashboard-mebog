function actualizarFechaFuente() {
    const hoy = new Date();

    // Restar 2 días
    hoy.setDate(hoy.getDate() - 2);

    const dia = String(hoy.getDate()).padStart(2, "0");
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const anio = hoy.getFullYear();

    const fechaFormateada = `${dia}/${mes}/${anio}`;

    document.getElementById("fuenteDatos").innerText =
        `Fuente: sistema SIEDCO, datos extraídos ${fechaFormateada}`;
}
// Ejecutar al cargar la página
window.addEventListener("load", actualizarFechaFuente);

// Animacion
function mostrarImagen(nombreImagen) {
    const img = document.getElementById("imgDashboard");

    img.classList.remove("animar-dashboard");
    void img.offsetWidth; // 👈 reinicia animación
    img.classList.add("animar-dashboard");

    img.src = "img/" + nombreImagen + ".png";
}
// Animacion Botones
function activarBoton(boton) {
    document.querySelectorAll(".filtros button")
        .forEach(b => b.classList.remove("activo"));
    boton.classList.add("activo");
}

