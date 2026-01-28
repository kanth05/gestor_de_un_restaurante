document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('signin-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const { email, password } = e.target

        const iniciarSesion = {
            email: email.value,
            password: password.value
        }

        const respuesta = await fetch('/api/auth/', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(iniciarSesion),
        });

        if(!respuesta.ok){
            alert('Ha ocurrido un error al iniciar sesion');
            return
        }

        const resultado = await respuesta.json();

        if(resultado.token){
            alert(resultado.mensaje);
            localStorage.setItem('userToken', resultado.token);
            window.location.href = '/';
        }else{
            alert(resultado.mensaje);
        }
    });
})