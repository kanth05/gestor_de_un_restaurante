import express from 'express';
import 'dotenv/config';
import db from './config/db.js'
import categoriaRouter from './routes/categoriaRoutes.js';
import menuRouter from './routes/menuRoutes.js'
import pedidoRouter from './routes/pedidoRoutes.js';
import Menu from './models/menu.js'
import Categoria from './models/categoria.js';
import Pedido from './models/pedido.js';
import authRouter from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

db();

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.static('public'));


app.use(express.json()); //Middleware para usar el objeto body

app.get('/', async (req, res) => {
    const menus = await Menu.find({ fecha_eliminado:null }).populate('categoria', 'nombre');
    return res.render('inicio', { menus });
})

app.get('/categorias', (req, res) => {
    return res.render('categorias');
})

app.get('/menus', async (req, res) => {
    const categorias = await Categoria.find({ fecha_eliminado: null });
    return res.render('menus', { categorias });
})

app.get('/pedidos', async (req, res) => {
    const pedidos = await Pedido.find().populate('menus', 'nombre precio');
    return res.render('pedidos', { pedidos });
})

app.get('/signin', (req, res) => {
    return res.render('signin');
})

app.use('/api/categorias', categoriaRouter);
app.use('/api/menus', menuRouter);
app.use('/api/pedidos', pedidoRouter);
app.use('/api/auth', authRouter);

app.listen(PORT, () =>{
    console.log('La api ya se encuentra en ejecucion en http://localhost:'+PORT )
})

