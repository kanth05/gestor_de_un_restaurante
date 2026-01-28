document.addEventListener('DOMContentLoaded', () => {

    const btnCerrarModal = document.getElementById('cerrar-modal-menu');
    const modalMenu = document.getElementById('modal-menu');
    const editarForm = document.getElementById('editar-menu-form');

    btnCerrarModal.addEventListener('click', () => {
        modalMenu.classList.toggle('hidden');
    });

    editarForm.addEventListener('submit', async (e) => {

        e.preventDefault();
        const { nombre, precio, categoria, menuId } = e.target

        const menuEditado = {
            nombre: nombre.value,
            precio: precio.value,
            categoria: categoria.value,
        }

        const respuesta = await fetch(`/api/menus/${menuId.value}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(menuEditado)
        });

        if(!respuesta.ok){
            alert('Ha ocurrido un error durante la actualizacion...');
            return
        }

        alert('El menu ha sido actualizado con exito');
        location.reload();
    })

})