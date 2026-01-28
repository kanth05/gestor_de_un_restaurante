import { agregarMenus } from './carrito.js'

document.addEventListener('DOMContentLoaded', () => {

    const btnMenus = document.querySelectorAll('.btn-menu');
    const btnEditar = document.querySelectorAll('.edit-btn');

    btnMenus.forEach( btnMenu => {
        btnMenu.addEventListener('click', (e) => {
            const menu = e.target.dataset;

            const nuevoPedido = {
                nombre: menu.nombre,
                precio: menu.precio,
                menuId: menu.id,
                id: Date.now().toString(),
            }

            agregarMenus(nuevoPedido)
        })
    });

    btnEditar.forEach( btn => {

        if(localStorage.getItem('userToken')){
            btn.classList.toggle('hidden');
        }

        btn.addEventListener('click', async (e) => {
            const modalMenu = document.getElementById('modal-menu');
            modalMenu.classList.toggle('hidden');

            const menu = e.currentTarget.dataset;

            const respuestaCategoria = await fetch('/api/categorias', {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if(!respuestaCategoria.ok){
                alert('No se han cargado las categorias correctamente.. no se puede editar');
            }

            const resultadoCategorias = await respuestaCategoria.json();

            const inputNombre = document.querySelector('#nombre');
            const inputPrecio = document.querySelector('#precio');
            const inputMenuId = document.querySelector('#menuId');
            const inputCategoria = document.querySelector('#categoria');

            inputNombre.value = '';
            inputPrecio.value = '';
            inputMenuId.value = '';
            inputCategoria.innerHTML = '';

            resultadoCategorias.categorias.forEach( categoria => {
                const option = document.createElement('option');
                option.innerText = categoria.nombre;
                option.value = categoria._id;
                inputCategoria.appendChild(option);
            })

            inputNombre.value = menu.nombre;
            inputPrecio.value = menu.precio;
            inputMenuId.value = menu.id;
            inputCategoria.value = menu.categoria;
        })
    })
})