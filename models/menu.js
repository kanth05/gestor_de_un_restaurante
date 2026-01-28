import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: [true, 'El campo nombre es obligatorio...'],
    },
    precio: {
        type: Number,
        default: 0,
        min: 0,
    },
    categoria:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'categorias',
        required: [true, 'Es necesario una categoria...']
    },
    disponibilidad: {
        type: Boolean,
        default: true
    },
    fecha_eliminado: Date,
},
{
    timestamps: true,
});

const Menu = mongoose.model('menus', menuSchema);

export default Menu