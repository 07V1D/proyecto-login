// API URL base
const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const loginForm = document.getElementById('loginForm');
const mensajeDiv = document.getElementById('mensaje');

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  const usuario = localStorage.getItem("usuario");
  if (usuario) {
    mostrarMensaje("Ya estás autenticado, redirigiendo a la página principal", true);
    window.location.href = "index_template.html";
  }
});

// Función para manejar el inicio de sesión
async function manejarLogin(event) {
  event.preventDefault();

  // Obtener valores del formulario
  const email = document.getElementById("email").value;
  const clave = document.getElementById("clave").value;

  try {
    // Enviar solicitud de inicio de sesión
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, clave })
    });

    const resultado = await response.json();

    if (resultado.success) {
      // Guardar información del usuario en localStorage
      localStorage.setItem("usuarioId", resultado.usuario.id_usuario);
      localStorage.setItem("usuarioNombre", resultado.usuario.nombre);
      localStorage.setItem("usuarioApellido", resultado.usuario.apellido);
      localStorage.setItem("usuarioEmail", resultado.usuario.email);
      localStorage.setItem("usuarioRol", resultado.usuario.rol);

      mostrarMensaje("Inicio de sesión exitoso. Redirigiendo...", true);
      setTimeout(() => {
        window.location.href = "productos.html";
      }, 2000);
    } else {
      mostrarMensaje(resultado.message, false);
    }

  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    mostrarMensaje("Error al procesar el inicio de sesión. Intente nuevamente.", false);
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

// Asociar evento al formulario
loginForm.addEventListener("submit", manejarLogin);
