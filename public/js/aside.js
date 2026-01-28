import { actualizarCarritoUI, inicializarListenersCarrito, crearPedido } from './carrito.js'

document.addEventListener('DOMContentLoaded', () =>{

    const carritoBar = document.getElementById('carrito-bar');
    const cerrarCarrito = document.getElementById('cerrar-carrito');
    const btnPagar = document.getElementById('btn-pagar');

    cerrarCarrito.addEventListener('click', () => {
        carritoBar.classList.toggle('hidden');
    })

    btnPagar.addEventListener('click', () =>{
        crearPedido();
    })

    actualizarCarritoUI()
    inicializarListenersCarrito();
})