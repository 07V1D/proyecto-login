// URL base
const API_URL = "http://localhost:3000/api";

// Elementos del DOM
const btnRegistro = document.getElementById("registrarse");
const mensajeDiv = document.getElementById("mensaje");

// Verificar si el usuario ya está autenticado
document.addEventListener("DOMContentLoaded", () => {
  const usuario = localStorage.getItem("usuario");
  if (usuario) {
    mostrarMensaje("Ya estás autenticado, redirigiendo a la página principal", true);
    window.location.href = "index_template.html";
  }
});

// Función para manejar el registro
async function manejarRegistro(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const usuario = document.getElementById("usuario").value;
  const email = document.getElementById("email").value;
  const clave = document.getElementById("password").value;
  const confirmClave = document.getElementById("confirmarClave").value;

  // Validar que las contraseñas coincidan
  if (clave !== confirmClave) {
    return mostrarMensaje("Las contraseñas no coinciden", false);
  }

  // Crear objeto de usuario
  const nuevoUsuario = {
    nombre,
    usuario,
    email,
    clave,
    rol: "cliente" // Por defecto, asignamos rol de cliente
  };

  try {
    // Enviar solicitud de registro
    const response = await fetch(`${API_URL}/auth/registro`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nuevoUsuario)
    });

    const resultado = await response.json();

    if (response.ok) {
      mostrarMensaje("Registro exitoso. Redirigiendo al inicio de sesión...", true);
      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
    } else {
      mostrarMensaje(resultado.message, false);
    }

  } catch (error) {
    console.error("Error en el registro:", error);
    mostrarMensaje("Error al procesar el registro, inténtelo nuevamente.", false);
  }
}

// Función para mostrar mensajes
function mostrarMensaje(texto, exito) {
  mensajeDiv.textContent = texto;
  mensajeDiv.style.display = "block";

  if (exito) {
    mensajeDiv.style.backgroundColor = "#d4edda";
    mensajeDiv.style.border = "1px solid #c3e6cb";
    mensajeDiv.style.color = "#155724";
  } else {
    mensajeDiv.style.backgroundColor = "#f8d7da";
    mensajeDiv.style.border = "1px solid #f5c6cb";
    mensajeDiv.style.color = "#721c24";
  }
}

// Asociar evento al botón de registro
btnRegistro.addEventListener("click", manejarRegistro);
