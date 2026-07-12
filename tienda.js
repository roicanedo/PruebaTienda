// ------------------------------------------------
// 1. LOS PRODUCTOS (esto en el futuro vendría de una base de datos)
// ------------------------------------------------
const productos = [
  { id: 1, nombre: "Camiseta básica", precio: 15.99 },
  { id: 2, nombre: "Sudadera con capucha", precio: 29.99 },
  { id: 3, nombre: "Gorra", precio: 9.99 },
  { id: 4, nombre: "Mochila", precio: 24.50 },
  { id: 5, nombre: "Zapatillas", precio: 45.00 },
  { id: 6, nombre: "Calcetines (pack 3)", precio: 7.99 },
];

// Aquí guardamos lo que el usuario mete al carrito
let carrito = [];

// ------------------------------------------------
// 2. PINTAR LOS PRODUCTOS EN LA PÁGINA
// ------------------------------------------------
function pintarProductos() {
  const contenedor = document.getElementById("lista-productos");
  contenedor.innerHTML = ""; // limpiamos por si acaso

  productos.forEach(producto => {
    // Creamos el HTML de cada tarjeta de producto
    const tarjeta = document.createElement("div");
    tarjeta.className = "producto";
    tarjeta.innerHTML = `
      <img src="https://via.placeholder.com/200x150?text=${encodeURIComponent(producto.nombre)}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <div class="precio">${producto.precio.toFixed(2)} €</div>
      <button onclick="anadirAlCarrito(${producto.id})">Añadir al carrito</button>
    `;
    contenedor.appendChild(tarjeta);
  });
}

// ------------------------------------------------
// 3. AÑADIR UN PRODUCTO AL CARRITO (falso, sin cobrar nada)
// ------------------------------------------------
function anadirAlCarrito(idProducto) {
  const producto = productos.find(p => p.id === idProducto);
  carrito.push(producto);
  actualizarContadorCarrito();
  alert(`Añadido al carrito: ${producto.nombre}`);
}

function actualizarContadorCarrito() {
  document.getElementById("contador-carrito").textContent = carrito.length;
}

// ------------------------------------------------
// 4. ARRANCAMOS LA PÁGINA
// ------------------------------------------------
pintarProductos();
