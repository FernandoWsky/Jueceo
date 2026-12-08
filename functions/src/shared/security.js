const admin = require("firebase-admin");
const { HttpsError } = require("firebase-functions/v2/https");

if (!admin.apps.length) admin.initializeApp();
const db = admin.firestore();

// Coincide con la cuenta superadministradora que ya existe en config.js.
// Antes de producción, mover este valor a configuración de entorno.
const SUPERADMIN_EMAIL = (process.env.JUECEO_SUPERADMIN_EMAIL || "torresrosadojesusfernando@gmail.com").toLowerCase();

function requireSignedIn(request) {
  if (!request.auth) throw new HttpsError("unauthenticated", "Debes iniciar sesión.");
  return {
    uid: request.auth.uid,
    email: String(request.auth.token.email || "").toLowerCase()
  };
}
function requireSuperAdmin(request) {
  const user = requireSignedIn(request);
  if (!user.email || user.email !== SUPERADMIN_EMAIL) {
    throw new HttpsError("permission-denied", "Solo el superadministrador puede realizar esta operación.");
  }
  return user;
}
function requireEventAdmin(user, event) {
  if (user.email === SUPERADMIN_EMAIL) return true;
  const admins = Array.isArray(event.admins) ? event.admins : [];
  return admins.map(x => String(x).trim().toLowerCase()).includes(user.email);
}
module.exports = { db, requireSignedIn, requireSuperAdmin, requireEventAdmin };
