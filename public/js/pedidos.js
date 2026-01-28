document.addEventListener('DOMContentLoaded', () => {

    const cambiarEstadoDePedido = (estadoActual) => {
        switch (estadoActual) {
            case "PENDIENTE":
                return "EN_PREPARACION"
            case "EN_PREPARACION":
                return "LISTO"
            case "LISTO":
                return "ENTREGADO"
            default:
                return estadoActual;
        }
    }

    const avanzarEstadoBtn = document.querySelectorAll('.avanzar-btn');
    const cancelarBtn = document.querySelectorAll('.btn-cancelar');

    avanzarEstadoBtn.forEach( btn => {
        btn.addEventListener('click', async (e) =>{
            const menu = e.target.dataset;
            const nuevoEstado = cambiarEstadoDePedido(menu.estado);

            const respuesta = await fetch(`/api/pedidos/estado/${menu.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ estado: nuevoEstado }),
            })

            if(!respuesta.ok){
                alert('Ha ocurrido un error al actualizar el estado del pedido');
                return
            }

            alert('El estado ha sido actualizado!');
            const estadoEtiqueta = e.target.parentNode.childNodes[3];
            estadoEtiqueta.innerText = `Estado: ${nuevoEstado}`
            e.target.dataset.estado = nuevoEstado;
        })
    })

    cancelarBtn.forEach( btn => {
        btn.addEventListener('click', async (e) =>{

            if(!localStorage.getItem('userToken')){
                alert('No puedes cancelar el pedido, hasta que inicies sesion');
                return
            }

            if(confirm('Estas seguro que quieres cancelar el pedido?')){
                const menu = e.target.dataset;
    
                const respuesta = await fetch(`/api/pedidos/estado/${menu.id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ estado: 'CANCELADO' }),
                })
    
                if(!respuesta.ok){
                    alert('Ha ocurrido un error al actualizar el estado del pedido');
                    return
                }
    
                alert('El pedido ha sido cancelado!');
                location.reload()
            }
        })
    })
})