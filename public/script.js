// Funcion para enviar el OTP
async function sendOTP(){
    // Una constante para obtener el correo
    const email = document.getElementById('email').value;

    const res = await fetch('/send-otp', { // Envia una solicitud a la ruta y obtiene la respuesta
        method: 'POST', // Usa el metodo POST
        headers:{ // Configura los encabezados de la solicitud
            'Content-Type': 'application/json' // Establece el tipo de contenido como JSON
        },
        // Envia el correo en el cuerpo de la solicitud como JSON
        body: JSON.stringify({email})
    });

    // Obtiene los datos de la respuesta como JSON
    const data = await res.json();
    document.getElementById('message').innerText = data.message; // Muestra el mensaje de la respuesta
}

// Funcion para verificar el OTP
async function verifyOTP(){
    const email = document.getElementById('email').value; // Obtiene el correo 
    const otp = document.getElementById('otp').value; // Obtiene el OTP

    // Envia una solicitud a la ruta y obtiene la respuesta
    const res = await fetch('/verify-otp', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({email, otp})
    });

    // Obtiene los datos de la respuesta
    const data = await res.json();
    document.getElementById('message').innerText = data.message;
}