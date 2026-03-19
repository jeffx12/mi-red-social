function mostrarRegistro() {
    const muro = document.getElementById('muro');
    muro.innerHTML = `
        <h2 class="titulo-muro">Crear Cuenta</h2>
        <div class="divisor"></div>
        <div class="formulario">
            <input type="text" id="nuevo-usuario" class="input-muro" placeholder="Nombre de usuario">
            <input type="email" class="input-muro" placeholder="Correo electronico">
            <input type="password" class="input-muro" placeholder="Contraseña">
            <button class="btn-muro" onclick="alert('¡Cuenta creada!')">Registrarse</button>
        </div>
    `;
}

function mostrarLogin() {
    const muro = document.getElementById('muro');
    muro.innerHTML = `
        <h2 class="titulo-muro">Iniciar Sesion</h2>
        <div class="divisor"></div>
        <div class="formulario">
            <input type="email" class="input-muro" placeholder="Correo electronico">
            <input type="password" class="input-muro" placeholder="Contraseña">
            <button class="btn-muro" onclick="alert('Sesion iniciada')">Iniciar Secion</button>
        </div>
    `;
}

function irAInicio() {
    const muro = document.getElementById('muro');

    // Restauramos el HTML del inicio
    muro.innerHTML = `
        <h2 class="titulo-muro">Bienvenidos</h2>
        <p>Selecciona una opcion para continuar</p>
        <p class="divisor"></p>
        <p clas="mensaje-vacio">Aun en desarrollo</p>
    `;
}

// Cerebro de Pedrito-bot
const memoriaIA = {
    cambiosDetectados: 0,
    ultimaSugerencia: ""
};

// Esta funcion hace que el bot lea el muro y reaccione
function analizarEntorno() {
    const muro = document.getElementById('muro');
    const globo = document.getElementById('globo-ia');
    let mensaje = "";

    
}