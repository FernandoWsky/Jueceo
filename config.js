// Datos del proyecto de Firebase "Contador de reps"
const firebaseConfig = {
  apiKey: "AIzaSyCyN-ny2Qrl6hjl_lvze1hKlnsO11BD1u4",
  authDomain: "contador-de-reps.firebaseapp.com",
  projectId: "contador-de-reps",
  appId: "1:767050773406:web:325326380ee172fe241c8f"
};

// Correo de la cuenta administradora (la que crea atletas y pruebas)
const ADMIN_EMAIL = "torresrosadojesusfernando@gmail.com";

// Puntos por posición en el marcador general (1.º, 2.º, 3.º...)
const PUNTOS = [10, 8, 6, 5, 4, 3, 2, 1];

// Cobro a organizadores (Opción A). Se muestra en la pantalla "Activar evento".
const PAGO = {
  precio: 750,        // Precio por evento en pesos. 0 = "por definir"
  moneda: 'MXN',
  banco: 'Mercado Pago W',
  clabe: '722969010078727397',
  titular: 'Jesus Fernando Torres Rosado',
  whatsapp: '529934589715',
  nota: 'Transfiere por Mercado Pago (CLABE) y envía tu comprobante por WhatsApp. Tu evento se activa al confirmar el pago.'
};
