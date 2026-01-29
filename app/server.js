require('dotenv').config(); // Carga las variables de entorno

const express = require('express'); // Importa express y nodemailer para enviar correos
const nodemailer = require('nodemailer');
const cors = require('cors'); // Importa cors que permite la comunicacion entre el front y el back
const bodyParser = require('body-parser'); // Importa body-parser para manejar el cuerpo de las solicitudes

const app = express(); // Crea una instancia de express para manejar las solicitudes
app.use(cors()); // Habilita la comunicacion entre el front y el back
app.use(bodyParser.json()); // Habilita el uso de json en las solicitudes
app.use(express.static('public')); 

let otpStorage = {}; // Objeto para almacenar los codigos de verificacion

// Configurar el transporte de gmail
const transporter = nodemailer.createTransport({ // Crea un transporte de nodemailer
    service: 'gmail', // Usa el servicio de gmail para enviar correos
    auth:{
        // Configura las credenciales del correo usando las variables de entorno
        user: process.env.CORREO,
        pass: process.env.CONTRA
    }
});

// Generar el OTP
function generateOTP(){
    return Math.floor(100000 + Math.random() * 900000); // Genera un numero aleatorio y lo devuelve
}

// Ruta para enviar el codigo
app.post('/send-otp', async (req, res) =>{ // Ruta para enviar el codigo
    const {email} = req.body; // Obtiene el correo del cuerpo de la solicitud
    const opt = generateOTP(); // Genera un codigo de verificacion

    otpStorage[email] = opt; // Almacena el codigo de verificacion en el objeto

    const mailOptions = { // Configura las opciones del correo
        from: 'correo@gmail.com',
        to: email,
        subject: 'Codigo de verificacion',
        text: `Tu codigo de verificacion es: ${opt}`
    };

    // Un manejo de errores para el envio del correo
    try{
        // Envia el correo usando el transporte de nodemailer
        await transporter.sendMail(mailOptions);
        // Devuelve un mensaje de que el codigo fue enviado correctamente o no
        res.json({success: true, message: 'Codigo enviado exitosamente'});
    }catch(error){
        res.json({success: false, message: 'Error al enviar el codigo'});
    }
});


// Ruta para verificar el codigo
app.post('/verify-otp', (req, res)=>{ // Ruta para verificar el codigo
    const {email, otp} = req.body; // Obtiene el correo y el codigo de verificacion del cuerpo de la solicitud

    if (otpStorage[email] == otp){ // Verifica si el codigo de verificacion es correcto
        delete otpStorage[email]; // Elimina el codigo de verificacion cuando se verifica correctamente
        res.json({success: true, message: 'Inicio de Sesion exitoso'}); // Muestra un mensaje de exito sino uno de error
    }else{
        res.json({success: false, message: 'Codigo incorrecto'});
    }
});

// Inicia el servidor en el puerto 3000 y lo muestra en la consola para hacer clic en el link
app.listen(3000, ()=>{ 
    console.log("Servidor en http://localhost:3000");
});