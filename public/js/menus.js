document.addEventListener('DOMContentLoaded', () => {

    const crearMenuForm = document.getElementById('crear-menu-form');

    crearMenuForm.addEventListener('submit', async(e) =>{
        e.preventDefault();

        const nombre = e.target.nombre.value;
        const precio = e.target.precio.value;
        const categoria = e.target.categoria.value;

        const nuevoMenu = {
            nombre,
            precio,
            categoria
        }

        const respuesta = await fetch('/api/menus', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoMenu)
        })

        if(!respuesta.ok){
            alert('Ha ocurrido un error al crear el menu...');
            return;
        }

        alert('Ha sido creado el menu con exito');
        return;
    })
})