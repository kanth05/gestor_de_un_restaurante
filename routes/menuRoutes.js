import { Router } from "express";
import Menu from "../models/menu.js"

const menuRouter = Router();

menuRouter.get('/', async (req, res) =>{
    try {
        
        const menus = await Menu.find({fecha_eliminado: null}).populate('categoria', 'nombre');

        if(!menus || menus.length == 0){
            return res.status(400).json({
                mensaje: 'No hay menus registrados',
                menus: [],
            })
        }

        return res.status(200).json({
            mensaje: 'Consulta exitosa de los menus',
            menus: menus
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al obtener el menu' + error
        })
    }
})

menuRouter.post('/', async (req, res) =>{
    try {
        const { nombre, precio, categoria } = req.body

        if(!nombre){
            return res.status(400).json({
                mensaje: 'El campo nombre es obligatorio...'
            })
        }

        if(!precio){
             return res.status(400).json({
                mensaje: 'El campo precio es obligatorio...'
            })
        }

        if(precio < 0){
            return res.status(400).json({
                mensaje: 'El campo precio no puede ser negativo...'
            })
        }

        if(!categoria){
            return res.status(400).json({
                mensaje: 'Cada menu debe tener asignado una categoria...'
            })
        }

        const nuevoMenu = {
            nombre,
            precio,
            categoria
        }

        const menuCreado = await Menu.create(nuevoMenu);

        if(menuCreado){
            return res.status(201).json({
                mensaje: 'El menu ha sido creado con exito!!',
                menu:menuCreado,
            })
        }else{
            return res.status(400).json({
                mensaje: 'No se pudo crear el menu deseado...'
            })
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al crear el menu' + error
        })
    }
})

menuRouter.put('/:id', async (req,res) =>{
    try {
        const id = req.params.id;

        const menu = await Menu.findById(id);

        if(!menu){
            return res.status(400).json({
                mensaje: 'El menu que busca no existe',
            })
        }

        console.log(req.body);

        menu.nombre = req.body.nombre || menu.nombre
        menu.precio = req.body.precio || menu.precio
        menu.categoria = req.body.categoria ||  menu.categoria

        const menuActualizado = await menu.save();

        if(menuActualizado){
            return res.status(200).json({
                mensaje: 'El menu ha sido actualizado',
                menu: menuActualizado
            })
        }else{
            return res.status(400).json({
                mensaje: 'El menu no ha sido actualizado',
            })
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al actualizar el menu' + error
        })
    }
})

menuRouter.delete('/:id', async (req,res) =>{
    try {
        const id = req.params.id;
        const menu = await Menu.findById(id);

        if(!menu){
            return res.status(400).json({
                mensaje: 'El menu que busca no existe',
            })
        }

        menu.fecha_eliminado = new Date();
        const menuEliminado = await menu.save();

        if(menuEliminado){
            return res.status(200).json({
                mensaje: 'El menu ha sido eliminado',
                menu: menuEliminado
            })
        }else{
            return res.status(400).json({
                mensaje: 'El menu no ha sido eliminado',
            })
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al actualizar el menu' + error
        })
    }
})

export default menuRouter;