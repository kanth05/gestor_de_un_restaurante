const STORAGE_KEY = "menus";
const CANTIDAD_PEDIDOS_ID = "cantidad-pedidos";
const LISTA_MENUS_ID = "lista-menus";
const TOTAL_PEDIDO_ID = "total-pedido"

const obtenerMenus = () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
};

const guardarMenus = (menus) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menus));
};

const agregarMenus = (menu) => {
  const menus = obtenerMenus();
  menus.push(menu);

  guardarMenus(menus);
  actualizarCarritoUI();
};

const obtenerTotalPedido = () =>{

    const menus = obtenerMenus()
    const total = menus.reduce( (total, menu) => {
        total += Number(menu.precio)
        return total
    }, 0)

    return total;
}

const actualizarContador = () => {
  const cantidadPedidos = document.getElementById(CANTIDAD_PEDIDOS_ID);

  if (cantidadPedidos) {
    const menus = obtenerMenus();
    cantidadPedidos.innerText = menus.length;
  }
};

const actualizarTotalUI = () => {

    const totalPedido = document.getElementById(TOTAL_PEDIDO_ID);
    const total = obtenerTotalPedido();

    totalPedido.innerHTML = `${total.toFixed(2)} $`
}

const crearHtmlItemMenu = (menu) => {
  return `
    <div class="w-full flex items-center justify-between border-2 border-primary 
    text-primary rounded-lg p-2 mt-2">
        <div class="flex justify-between gap-4">
            <p class="text-xs">${menu.nombre} - ${menu.precio}$</p>
        </div>
        <button data-id="${menu.id}" class="btn-eliminar-menu text-bold text-primary text-xs">
            X
        </button>
    </div>
    `;
};

const actualizarCarritoUI = () => {
  const listaMenu = document.getElementById(LISTA_MENUS_ID);
  const menus = obtenerMenus();

  if (listaMenu) {
    listaMenu.innerHTML = "";
    if (menus.length > 0) {
      menus.forEach((menu) => {
        listaMenu.innerHTML += crearHtmlItemMenu(menu);
      });
    } else {
      listaMenu.innerHTML =
        '<p class="font-semibold text-md text-black">No hay ningún menú seleccionado</p>';
    }
  }

  actualizarContador();
  actualizarTotalUI();
};

const inicializarListenersCarrito = () =>{

    const listaMenu = document.getElementById(LISTA_MENUS_ID);

    listaMenu.addEventListener('click', (e) =>{
        if(e.target?.classList.contains('btn-eliminar-menu')){
            const id = e.target.dataset.id;
            eliminarMenu(id);
        }
    })

}

const eliminarMenu = (id) => {

    const menus = obtenerMenus();

    const nuevoMenus = menus.filter( menu => menu.id != id)

    guardarMenus(nuevoMenus);
    actualizarCarritoUI();

}

const crearPedido = async() =>{
    try {
        const menus = obtenerMenus();

        if(menus.length == 0){
            alert('No se puede procesar el pago, porque el carrito esta vacio');
            return
        }

        const menusId = menus.map( menu => menu.menuId );

        const nuevoPedido = {
            menus: menusId
        }

        const respuesta = await fetch('/api/pedidos', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoPedido)
        })

        if(!respuesta.ok){
            alert('Ha ocurrido un error durante la creacion del pedidod...');
            return
        }

        alert('Tu pedido ha sido procesado!!!');

        localStorage.removeItem(STORAGE_KEY);
        actualizarCarritoUI();

    } catch (error) {
        console.error(error);
        alert('No se ha podido procesar el pago...')
    }
}

export { 
    obtenerMenus, 
    guardarMenus, 
    agregarMenus, 
    actualizarCarritoUI, 
    inicializarListenersCarrito,
    crearPedido,
};
