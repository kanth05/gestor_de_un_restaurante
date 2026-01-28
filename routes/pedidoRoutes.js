import { Router } from "express";
import Menu from "../models/menu.js"
import Pedido from "../models/pedido.js"

const pedidoRouter = Router();

const ENUM_ESTADO = [
    "PENDIENTE",
    "EN_PREPARACION",
    "LISTO",
    "ENTREGADO",
    "CANCELADO"
]

pedidoRouter.get('/', async (req, res) =>{
    try {
        const pedidos = await Pedido
            .find({fecha_eliminado: null})
            .populate('menus', 'nombre precio');
        
        if(!pedidos || pedidos.length == 0){
            return res.status(400).json({
                mensaje: 'No hay pedidos registrados'
            })
        }

        return res.status(200).json({
            mensaje: 'Se han obtenido los pedidos exitosamente',
            pedidos: pedidos
        });

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al obtener los nuevo pedido' + error
        })
    }
})

pedidoRouter.get('/:id', async (req, res) =>{
    try {
        const id = req.params.id

        const pedido = await Pedido
            .findById(id)
            .populate('menus', 'nombre precio');
        
        if(!pedido){
            return res.status(400).json({
                mensaje: 'El pedido que buscas, no esta registrado'
            })
        }

        return res.status(200).json({
            mensaje: 'Se ha obtenido el pedido exitosamente',
            pedido: pedido
        });

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al obtener los nuevo pedido' + error
        })
    }
})

pedidoRouter.post('/', async (req, res) =>{
    try {
        const { menus, observaciones } = req.body

        if(!menus || menus.length == 0){
            return res.status(400).json({
                mensaje: 'Debe de registrarle al menos un menu'
            })
        }

        const menuIdUnicos = [... new Set(menus)];

        const menusEncontrados = await Menu.find({
            _id: {
                $in: menuIdUnicos
            }
        })

        if(menuIdUnicos.length != menusEncontrados.length){
            return res.status(400).json({
                mensaje: 'Uno de los IDs recibidos, no corresponde a un menu...'
            })
        }

        const menusCantidad = menus.reduce((acc, menu) => {
            const id = menu.toString();
            acc[id] = (acc[id] || 0) + 1;
            return acc;
        }, {})

        let total = 0;

        menusEncontrados.forEach( menu => {
            const id = menu._id.toString();
            total += menusCantidad[id] * menu.precio
        })

        const nuevoPedido = {
            menus,
            total,
            observaciones
        }

        const pedidoCreado = await Pedido.create(nuevoPedido);

        if(pedidoCreado){
            return res.status(201).json({
                mensaje: 'El pedido ha sido creado y esta pendiente...',
                pedido: pedidoCreado
            });
        }else{
            return res.status(400).json({
                mensaje: 'El pedido no ha sido creado...',
            });
        }
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al crear un nuevo pedido'
        })
    }
})

pedidoRouter.put('/estado/:id', async (req, res) => {
    try {
        const id = req.params.id
        const { estado } = req.body

        if(!estado || !ENUM_ESTADO.includes(estado)){
            return res.status(400).json({
                mensaje: 'Debe de enviar un estado correcto para actualizar el pedido'
            })
        }

        const pedido = await Pedido.findById(id);

        if(!pedido){
            return res.status(400).json({
                mensaje: 'El pedido que desea actualizar, no existe'
            })
        }

        pedido.estado = estado || pedido.estado;

        const pedidoActualizado = await pedido.save();

        if(pedidoActualizado){
            return res.status(200).json({
                mensaje: 'El pedido ha sido actualizado a: ' + estado
            })
        }else{
            return res.status(400).json({
                mensaje: 'El pedido no ha sido actualizado...'
            })
        }

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al modificar el estado del pedido'
        })
    }
})

pedidoRouter.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id

        const pedido = await Pedido.findById(id);

        if(!pedido){
            return res.status(400).json({
                mensaje: 'El pedido que desea eliminar, no existe'
            })
        }

        pedido.fecha_eliminado = new Date();
        pedido.estado = ENUM_ESTADO[4];

        const pedidoEliminado = await pedido.save();

        if(pedidoEliminado){
            return res.status(200).json({
                mensaje: 'El pedido ha sido eliminado'
            })
        }else{
            return res.status(400).json({
                mensaje: 'El pedido no ha sido eliminado...'
            })
        }

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al modificar el estado del pedido'
        })
    }
})

export default pedidoRouter;