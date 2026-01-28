import { Router } from "express";
import Categoria from "../models/categoria.js";

const categoriaRouter = Router();

categoriaRouter.get('/', async (req, res) =>{
    try {
        const categorias = await Categoria.find({ fecha_eliminado: null});

        if(!categorias || categorias.length == 0){
            return res.status(400).json({
                mensaje: 'No hay categorias registradas...'
            })
        }

        return res.status(200).json({
            mensaje: 'Consulta exitosa',
            categorias: categorias
        })

    } catch (error) {
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al consultar las categorias...' + error
        })
    }
});

categoriaRouter.post('/', async (req, res) =>{
    try {
        const { nombre } = req.body

        if(!nombre){
            return res.status(400).json({
                mensaje: 'El nombre de la categoria es obligatorio...'
            });
        }

        const nuevaCategoria = {
            nombre
        }

        const categoriaCreada = await Categoria.create(nuevaCategoria);

        if(categoriaCreada){
            return res.status(201).json({
                mensaje: 'Ha sido creada la categoria exitosamente',
                categoria: categoriaCreada
            })
        }else{
            return res.status(400).json({
                mensaje: 'No ha sido creada la categoria...',
            })
        }

    } catch (error) {
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al crear la categoria...' + error
        })
    }
})

categoriaRouter.put('/:id', async(req, res) =>{
    try {
        const id = req.params.id;
        const categoria = await Categoria.findById(id)

        if(!categoria){
            return res.status(400).json({
                mensaje: 'La categoria a actualizar, no existe...'
            })
        }

        categoria.nombre = req.body.nombre || categoria.nombre;
        const categoriaActualiza = await categoria.save();

        if(categoriaActualiza){
            return res.status(200).json({
                mensaje: 'La categoria ha sido actualizada',
                categoria: categoriaActualiza
            })
        }else{
            return res.status(400).json({
                mensaje: 'La categoria no se pudo actualizar...'
            })
        }
    } catch (error) {
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al crear la categoria...' + error
        })
    }
} )

categoriaRouter.delete('/:id', async(req, res) =>{
    try {
        const id = req.params.id;
        const categoria = await Categoria.findById(id)

        if(!categoria){
            return res.status(400).json({
                mensaje: 'La categoria a actualizar, no existe...'
            })
        }

        categoria.fecha_eliminado = new Date();

        const categoriaEliminado = await categoria.save();

        if(categoriaEliminado){
            return res.status(200).json({
                mensaje: 'La categoria ha sido eliminada',
                categoria: categoriaEliminado
            })
        }else{
            return res.status(400).json({
                mensaje: 'La categoria no se pudo eliminar...'
            })
        }
    } catch (error) {
        return res.status(500).json({
            mensaje: 'Ha ocurrido un error al crear la categoria...' + error
        })
    }
})

export default categoriaRouter;