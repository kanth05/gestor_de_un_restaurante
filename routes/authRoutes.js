import { Router } from "express";

const authRouter = Router();

authRouter.post('/', (req, res) => {
    const { email, password } = req.body;

    if(!email){
        return res.status(200).json({
            mensaje: 'El correo no puede estar vacio'
        })
    }

    if(!password){
        return res.status(200).json({
            mensaje: 'El password no puede estar vacio'
        })
    }

    if(password.length < 6){
        return res.status(200).json({
            mensaje: 'El password debe de tener mas de 6 caracteres'
        })
    }

    const correoAdmin = 'admin@gmail.com';
    const passwordAdmin = '123456';

    if(email == correoAdmin && password == passwordAdmin){
        return res.status(200).json({
            token: 'token_inicio_sesion',
            mensaje: 'Se ha iniciado sesion correctamente'
        })
    }else{
        return res.status(200).json({
            mensaje: 'Las credenciales son incorrectas'
        })
    }
})

export default authRouter;