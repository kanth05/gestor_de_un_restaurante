import mongoose from 'mongoose'
import 'dotenv/config';

const MONGODB_URI = process.env.MONGODB_URI  || '';

function db(){
    mongoose.connect(MONGODB_URI)
        .then( () => console.log('Conexion exitosa...'))
        .catch( err => console.log('No se pudo realizar la conexion...' + err))
}

export default db;