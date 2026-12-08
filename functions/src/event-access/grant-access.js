const { FieldValue } = require("firebase-admin/firestore");

// Debe invocarse dentro de una transacción de Firestore.
// La decisión de conceder acceso ya debe haber sido autorizada por el caller.
function grantEventAccess(tx, { accessRef, eventRef, eventId, payment, actorUid }) {
  tx.set(accessRef, {
    eventId,
    organizationId: payment.organizationId || null,
    status: "active",
    source: "manual_transfer",
    paymentRequestId: eventId,
    amount: payment.amount,
    currency: payment.currency || "MXN",
    activatedBy: actorUid,
    activatedAt: FieldValue.serverTimestamp(),
    validUntil: null
  });
  tx.update(eventRef, { accessStatus: "active" });
}

module.exports = { grantEventAccess };
