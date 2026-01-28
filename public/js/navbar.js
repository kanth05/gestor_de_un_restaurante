document.addEventListener('DOMContentLoaded', () => {

    const carrito = document.getElementById('carrito');
    const signupButton = document.getElementById('signup-button');

    if(window.location.pathname == '/'){
        carrito.classList.toggle('hidden');
    }

    carrito.addEventListener('click', () => {
        const carritoBar = document.getElementById('carrito-bar');
        carritoBar.classList.toggle('hidden');
    })

    if(signupButton){
        signupButton.addEventListener('click', () => {

            const userToken = localStorage.getItem('userToken');

            if(userToken){
                localStorage.removeItem('userToken');
                alert('Se ha cerrado la sesion');
                window.location.href = '/'
            }else{
                window.location.href = '/signin'
            }
        })
    }
});
