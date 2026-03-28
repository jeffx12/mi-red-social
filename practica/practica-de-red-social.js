const API_KEY_GEMINI = CONFIG.API_KEY;
// Cambiamos a v1beta y nos aseguramos de que no haya espacios
const URL_API = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY_GEMINI}`;

async function preguntarAIA(instruccionesAlBot) {
    const globo = document.getElementById('globo-ia');
    globo.innerHTML = "<strong>Pedrito-bot:</strong> <br> Intentando conectar...";
    globo.style.display = "block";

    try {
        const data = { contents: [{ parts: [{ text: instruccionesAlBot }] }] };
        
        // Intentamos la llamada real
        const respuesta = await fetch(URL_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        if (respuesta.ok) {
            const json = await respuesta.json();
            const textoDeIA = json.candidates[0].content.parts[0].text;
            // Si funciona, Pedrito responde normal
            globo.innerHTML = `<strong>Pedrito-bot (IA Real):</strong> <br> ${textoDeIA}`;
        } else {
            // SI FALLA (Error 404, etc.)
            console.warn("Google no respondió, activando cerebro local...");
            
            // Creamos una respuesta basada en lo que Jeff está haciendo
            let respuestaLocal = "¡Sigue así, Jeff! Tu código va por buen camino.";
            
            if(instruccionesAlBot.includes("saludo")) {
                respuestaLocal = "¡Hola Jeferson! Google está bloqueado, pero yo sigo aquí para motivarte.";
            } else if(instruccionesAlBot.includes("muro")) {
                respuestaLocal = "Veo que actualizaste el muro. ¡Ese diseño oscuro está quedando de nivel senior!";
            }

            // Avisamos que es el Cerebro de Repuesto
            globo.innerHTML = `<strong>Pedrito-bot (Cerebro de Repuesto 🧠):</strong> <br> ${respuestaLocal}`;
        }

    } catch (e) {
        // Por si no hay internet del todo
        globo.innerHTML = "<strong>Pedrito-bot (Modo Offline):</strong> <br> ¡Nada nos detiene, Jeff! Revisa tu conexión pero sigue programando.";
    }

    setTimeout(() => { globo.style.display = 'none'; }, 10000);
}

// El observador: Sigue mirando el muro
const observador = new MutationObserver(() => {
    // Cuando detecta un cambio, prepara el mensaje para la IA
    const muro = document.getElementById('muro');

    // Le explicamos el contexto a la IA para que sepa que esta viendo
    const contexto = `
        Eres Pedrito-bot, un asistente de IA que está ayudando a su creador, Jeferson (Jeff), a construir su red social en modo oscuro.
        Jeff acaba de cambiar el contenido del muro a: "${muro.innerText}".
        Analiza ese contenido y dale a Jeff una idea creativa, un consejo de diseño web o un recordatorio de lógica de C++ relacionado.
        Tu respuesta debe ser corta, amigable y motivadora. No expliques el código, solo da la sugerencia.
    `;

    // Hacemos la llamada real
    preguntarAIA(contexto);
});

window.onload = () => {
    const muro = document.getElementById('muro');
    observador.observe(muro, { childList: true });
};

// Funcion para cuando haces click en el robot (ahora le pide un saludo aleatorio)
function hablarConIA() {
    const saludoContexto = "Eres Pedrito-bot. Jeff te acaba de hacer clic. Dale un saludo corto, alegre y motívalo a seguir programando hoy.";
    preguntarAIA(saludoContexto);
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