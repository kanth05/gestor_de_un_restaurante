document.addEventListener('DOMContentLoaded', () => {
    const categoriaForm = document.getElementById('crear-categoria-form');

    categoriaForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nombre = e.target.nombre.value;
        const nuevaCategoria = {
            nombre
        }

        const response = await fetch('/api/categorias', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevaCategoria)
        })

        if(!response.ok){
            alert('No se ha creado la categoria');
            return
        }

        alert('Se ha creado la categoria');
        categoriaForm.reset();
    });
})