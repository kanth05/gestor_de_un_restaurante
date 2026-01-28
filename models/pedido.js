import mongoose from "mongoose";

const ENUM_ESTADO = [
    "PENDIENTE",
    "EN_PREPARACION",
    "LISTO",
    "ENTREGADO",
    "CANCELADO"
] // pendiente, en preparación, listo, entregado, cancelado.

const pedidoSchema = new mongoose.Schema({
    menus:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'menus',
            required: [true, 'Los pedidos deben tener al menus un menu cargado...']
        }
    ],
    total:{
        type: Number,
        default: 0,
        required: true,
        min: 0,
    },
    estado:{
        type: String,
        enum: ENUM_ESTADO,
        default: ENUM_ESTADO[0],
    },
    observaciones: String,
    fecha_eliminado: Date,
},
{
    timestamps: true,
});

const Pedido = mongoose.model('pedidos', pedidoSchema);

export default Pedido