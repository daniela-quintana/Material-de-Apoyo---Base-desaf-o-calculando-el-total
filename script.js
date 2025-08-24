precio = 400000;
valorTotal = 0;

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;

valorSpan = document.querySelector(".valor-total");
valorSpan.innerHTML = valorTotal;

function agregar() {
  let cantidadSpan = document.querySelector(".cantidad");
  let cantidad = Number(cantidadSpan.innerHTML) + 1;
  let nuevoPrecio = precio * cantidad;

  cantidadSpan.innerHTML = cantidad;
  valorSpan.innerHTML = nuevoPrecio;
}

function quitar() {
  let cantidadSpan = document.querySelector(".cantidad");
  let cantidad = Number(cantidadSpan.innerHTML);

  if (cantidad > 0) {
      cantidad--;
      cantidadSpan.innerHTML = cantidad;
      valorSpan.innerHTML = precio * cantidad;
  }
}