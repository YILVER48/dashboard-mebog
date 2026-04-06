
/********************************
 ELEMENTOS
*********************************/
const headerDashboard = document.querySelector(".header-dashboard");
const filtros = document.querySelector(".filtros");
const panelDashboard = document.querySelector(".panel-dashboard");
const panelInsumos = document.getElementById("panelinsumos");
const imgDashboard = document.getElementById("imgDashboard");
const btnInicio = document.getElementById("btn-inicio");
const fuenteDatos = document.getElementById("fuenteDatos");

/********************************
 CLICK CATEGORÍA
*********************************/
function clickCategoria(categoria, imagen) {

    categoriaActual = categoria;

    // RESET GENERAL
    headerDashboard.style.display = "flex";
    filtros.style.display = "flex";
    panelDashboard.style.display = "block";
    panelInsumos.style.display = "none";

    // MOSTRAR BOTÓN INICIO
    btnInicio.style.display = "block";

    // ================= INSUMOS =================
    if (categoria === "insumos") {
        panelDashboard.style.display = "none";
        panelInsumos.style.display = "flex";

        // ❌ OCULTAR HEADER Y FILTROS
        headerDashboard.style.display = "none";
        filtros.style.display = "none";

        return;
    }

    // ================= OTRAS CATEGORÍAS =================
    mostrarImagen(imagen);
}

/********************************
 BOTÓN INICIO
*********************************/
function resetearVista() {

    // OCULTAR INSUMOS
    panelInsumos.style.display = "none";

    // MOSTRAR DASHBOARD
    panelDashboard.style.display = "block";
    headerDashboard.style.display = "flex";
    filtros.style.display = "flex";

    // MOSTRAR BOTONES SIDEBAR
    ["automotores", "motos", "personas", "insumos"].forEach(btn => {
        document.getElementById("btn-" + btn).style.display = "block";
    });

    categoriaActual = "automotores";

   

    btnInicio.style.display = "none";
}

/********************************
 BOTONES MES / SEMANA
*********************************/
function verMes() {
    mostrarImagen(categoriaActual + "mes");
}

function verSemana() {
    mostrarImagen(categoriaActual + "sem");
}

/********************************
 VISUALIZAR PDF
*********************************/
function verPDF(ruta) {
    const visor = document.getElementById("visorPDF");
    visor.src = ruta;
    visor.style.display = "block";
}



function seleccionarDelito(nombreDelito, imagen) {

    // Cambiar título
    const titulo = document.getElementById("titulo-delito");
    titulo.textContent = nombreDelito;

    // Mostrar imagen correspondiente
    panelDashboard.style.display = "block";
    panelInsumos.style.display = "none";
    imgDashboard.style.display = "block";
    imgDashboard.src = "img/" + imagen + ".png";

    // Activar botón inicio
    btnInicio.style.display = "block";

    // Guardar categoría (opcional)
    categoriaActual = imagen.replace("ac", "");
}