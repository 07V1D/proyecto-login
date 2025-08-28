// URL de la API
const API_URL = "http://localhost:3000/api/";
let productos = [];


// Referencias a elementos del DOM
const formulario = document.getElementById("formulario");
const contenedorCards = document.getElementById("contenedorCards");
const templateCard = document.getElementById("template-card").content;
const btnCancelar = document.getElementById("btnCancelar");
const previewImagen = document.getElementById("previewImagen");

// Variables de control
let editando = false;
let idEditando = null;

// Función para obtener productos
async function obtenerProductos() {
  try {
    const respuesta = await fetch(API_URL);
    const productos = await respuesta.json();
    mostrarProductos(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
  }
}

// Función para mostrar productos en cards
function mostrarProductos(productos) {
  contenedorCards.innerHTML = "";
  productos.forEach((producto) => {
    const clone = document.importNode(templateCard, true);

    clone.querySelector(".producto-nombre").textContent = producto.nombre;
    clone.querySelector(".producto-descripcion").textContent =
      producto.descripcion;
    clone.querySelector(".producto-precio").textContent =
      "$" + producto.precio.toFixed(2);

    // Mostrar imagen si existe
    const img = clone.querySelector(".producto-imagen");
    if (producto.imagen) {
      img.src = producto.imagen;
      img.style.display = "block";
    }

    // Botón editar
    clone.querySelector(".btn-editar").addEventListener("click", () => {
      cargarProductoEnFormulario(producto);
    });

    // Botón eliminar
    clone.querySelector(".btn-eliminar").addEventListener("click", () => {
      eliminarProducto(producto._id);
    });

    contenedorCards.appendChild(clone);
  });
}

// Función para guardar o actualizar producto
formulario.addEventListener("submit", async (e) => {
  e.preventDefault();

  const producto = {
    nombre: document.getElementById("nombre").value,
    descripcion: document.getElementById("descripcion").value,
    categoria: document.getElementById("categoria").value,
    entradas: parseInt(document.getElementById("entradas").value),
    salidas: parseInt(document.getElementById("salidas").value),
    stock: parseInt(document.getElementById("stock").value),
    precio: parseFloat(document.getElementById("precio").value),
    imagen: previewImagen.src !== "" ? previewImagen.src : null,
  };

  try {
    if (editando) {
      // Editar producto
      const respuesta = await fetch(`${API_URL}/${idEditando}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
      });
      const data = await respuesta.json();
      console.log("Producto actualizado:", data);
      editando = false;
      idEditando = null;
    } else {
      // Crear producto
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
      });
      const data = await respuesta.json();
      console.log("Producto creado:", data);
    }
    formulario.reset();
    previewImagen.style.display = "none";
    obtenerProductos();
  } catch (error) {
    console.error("Error al guardar producto:", error);
  }
});

// Función para cargar un producto en el formulario para edición
function cargarProductoEnFormulario(producto) {
  document.getElementById("id-producto").value = producto._id;
  document.getElementById("nombre").value = producto.nombre;
  document.getElementById("descripcion").value = producto.descripcion;
  document.getElementById("categoria").value = producto.categoria;
  document.getElementById("entradas").value = producto.entradas;
  document.getElementById("salidas").value = producto.salidas;
  document.getElementById("stock").value = producto.stock;
  document.getElementById("precio").value = producto.precio;

  if (producto.imagen) {
    previewImagen.src = producto.imagen;
    previewImagen.style.display = "block";
  }

  editando = true;
  idEditando = producto._id;
}

// Función para eliminar producto
async function eliminarProducto(id) {
  if (confirm("¿Seguro que deseas eliminar este producto?")) {
    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      const data = await respuesta.json();
      console.log("Producto eliminado:", data);
      obtenerProductos();
    } catch (error) {
      console.error("Error al eliminar producto:", error);
    }
  }
}

// Cancelar edición
btnCancelar.addEventListener("click", () => {
  formulario.reset();
  previewImagen.style.display = "none";
  editando = false;
  idEditando = null;
});

// Previsualizar imagen al seleccionar archivo
document.getElementById("imagen").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      previewImagen.src = event.target.result;
      previewImagen.style.display = "block";
    };
    reader.readAsDataURL(file);
  }
});

// Inicializar
obtenerProductos();
