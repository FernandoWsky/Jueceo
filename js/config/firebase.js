// Adaptador para los módulos nuevos. Requiere que Firebase Compat ya esté cargado
// y que la aplicación principal haya ejecutado firebase.initializeApp(config).
// No inicializa una segunda aplicación ni modifica app.js.
if (!globalThis.firebase || !firebase.apps || !firebase.apps.length) {
  throw new Error("Jueceo: carga Firebase Compat y la inicialización actual antes de estos módulos.");
}
export const firebaseApp = firebase.app();
export const db = firebaseApp.firestore();
export const auth = firebaseApp.auth();
export const functions = firebaseApp.functions();
