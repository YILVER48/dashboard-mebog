/*****************************************
 * SALUDO DEFINITIVO - SIN INTERFERENCIAS
 *****************************************/
function aplicarSaludoInmune() {
    const el = document.getElementById("saludo-usuario");
    if (!el) return;

    // 1. Obtenemos el nombre (Prioridad: LocalStorage -> Fallback: Yilver)
    let raw = localStorage.getItem("usuarioActivo") || "Yilver.Usuario";
    let nombre = raw.split(".")[0];
    nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();

    // 2. Lógica de Hora e Icono
    const hora = new Date().getHours();
    let textoSaludo = "";
    let icono = "";

    if (hora >= 5 && hora < 12) {
        textoSaludo = "Buen día";
        icono = "☀️";
    } else if (hora >= 12 && hora < 18) {
        textoSaludo = "Buena tarde";
        icono = "🌤️";
    } else {
        textoSaludo = "Buena noche";
        icono = "🌙";
    }

    // 3. Inyectamos el contenido FINAL
    // Importante: No uses .textContent, usa .innerHTML
    el.innerHTML = `${icono} <strong style="color: #0d6efd;">${nombre}</strong>, ¡${textoSaludo}! Bienvenido.`;
    
    console.log("✅ Saludo aplicado correctamente:", textoSaludo);
}

// Lo ejecutamos inmediatamente y también cuando la página termine de cargar por si acaso
aplicarSaludoInmune();
window.addEventListener('load', aplicarSaludoInmune);

// ESTO ES CLAVE: Si hay otro script borrándolo, esto lo vuelve a poner 1 segundo después
setTimeout(aplicarSaludoInmune, 1000);