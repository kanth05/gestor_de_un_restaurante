import mongoose from "mongoose";

const categoriaSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: [true, 'El campo nombre es obligatorio'],
        trim: true,
    },
    fecha_eliminado: Date,
},
{
    timestamps: true
});

const Categoria = mongoose.model('categorias', categoriaSchema);

export default Categoria;