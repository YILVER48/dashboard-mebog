/********************************
 LOGIN
*********************************/
function login() {
    const usuario = document.getElementById("usuario").value;
    const clave = document.getElementById("clave").value;
    const mensaje = document.getElementById("mensaje");

    const usuarios = {
        "yilver.cuellar": "123",
        "saul.galvis": "Bogota2025*+",
        "edward.perdomo": "colombia2026*+",
        "jhonatan.macias": "Colombia2025*+",
        "Juan.diaz": "Bogota2025"
    };

    if (usuarios[usuario] === clave) {

        // 👉 Guardar usuario activo
        localStorage.setItem("usuarioActivo", usuario);

        // Ocultar login y mostrar dashboard
        document.querySelector(".login-container").style.display = "none";
        document.querySelector(".dashboard-container").style.display = "flex";

        // 👉 NO mostrar imagen automática si no quieres
        // mostrarImagen("automotoresac");

        mostrarSaludo();

    } else {
        mensaje.textContent = "❌ Usuario o contraseña incorrectos";
    }
}


function mostrarSaludo() {
    const usuario = localStorage.getItem("usuarioActivo");

    if (!usuario) return;

    const nombre = usuario.split(".")[0];
    const nombreFinal = nombre.charAt(0).toUpperCase() + nombre.slice(1);

    document.getElementById("saludo-usuario").innerText =
        `${nombreFinal} bienvenido`;
}