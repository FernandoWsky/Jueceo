// Ayudantes de interfaz. La autorización real siempre se vuelve a validar
// en Cloud Functions; nunca usar estas funciones como única barrera de seguridad.
export function normalizeEmail(email = "") {
  return String(email).trim().toLowerCase();
}
export function isEventAdmin(eventData, user) {
  if (!eventData || !user) return false;
  const email = normalizeEmail(user.email);
  return Boolean(email && Array.isArray(eventData.admins) &&
    eventData.admins.map(normalizeEmail).includes(email));
}
export function isSuperAdmin(user, configuredEmail) {
  return Boolean(user && configuredEmail &&
    normalizeEmail(user.email) === normalizeEmail(configuredEmail));
}
