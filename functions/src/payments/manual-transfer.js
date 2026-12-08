const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { FieldValue } = require("firebase-admin/firestore");
const { db, requireSignedIn, requireSuperAdmin, requireEventAdmin } = require("../shared/security");

exports.requestEventActivation = onCall(async request => {
  const user = requireSignedIn(request);
  const eventId = String(request.data?.eventId || "").trim();
  if (!eventId) throw new HttpsError("invalid-argument", "Falta eventId.");

  const eventRef = db.collection("eventos").doc(eventId);
  const requestRef = db.collection("eventAccessRequests").doc(eventId);

  return db.runTransaction(async tx => {
    const eventSnap = await tx.get(eventRef);
    if (!eventSnap.exists) throw new HttpsError("not-found", "El evento no existe.");
    const event = eventSnap.data();
    if (!requireEventAdmin(user, event)) {
      throw new HttpsError("permission-denied", "No tienes permiso para solicitar acceso a este evento.");
    }

    const accessSnap = await tx.get(db.collection("eventAccess").doc(eventId));
    if (accessSnap.exists && accessSnap.data().status === "active") {
      throw new HttpsError("already-exists", "Este evento ya tiene acceso activo.");
    }

    const oldRequest = await tx.get(requestRef);
    if (oldRequest.exists && ["awaiting_quote", "awaiting_transfer", "under_review"].includes(oldRequest.data().status)) {
      return { requestId: eventId, status: oldRequest.data().status, reused: true };
    }

    tx.set(requestRef, {
      eventId,
      eventName: event.nombre || "",
      organizationId: event.organizationId || null,
      requestedBy: user.uid,
      requestedByEmail: user.email,
      status: "awaiting_quote",
      currency: "MXN",
      amount: null,
      transferReference: null,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    tx.set(eventRef, { accessStatus: "pending_payment" }, { merge: true });
    return { requestId: eventId, status: "awaiting_quote", reused: false };
  });
});

exports.setTransferQuote = onCall(async request => {
  requireSuperAdmin(request);
  const eventId = String(request.data?.eventId || "").trim();
  const amountMXN = Number(request.data?.amountMXN);
  const note = String(request.data?.note || "").trim().slice(0, 500);
  if (!eventId || !Number.isFinite(amountMXN) || amountMXN <= 0) {
    throw new HttpsError("invalid-argument", "Evento e importe MXN válido son obligatorios.");
  }
  const ref = db.collection("eventAccessRequests").doc(eventId);
  await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists || snap.data().status !== "awaiting_quote") {
      throw new HttpsError("failed-precondition", "La solicitud no está pendiente de cotización.");
    }
    tx.update(ref, {
      amount: Math.round(amountMXN * 100) / 100,
      currency: "MXN",
      note,
      status: "awaiting_transfer",
      quotedBy: request.auth.uid,
      quotedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
  });
  return { eventId, status: "awaiting_transfer" };
});

exports.confirmManualTransfer = onCall(async request => {
  requireSuperAdmin(request);
  const eventId = String(request.data?.eventId || "").trim();
  const transferReference = String(request.data?.transferReference || "").trim().slice(0, 120);
  if (!eventId) throw new HttpsError("invalid-argument", "Falta eventId.");

  const requestRef = db.collection("eventAccessRequests").doc(eventId);
  const accessRef = db.collection("eventAccess").doc(eventId);
  const eventRef = db.collection("eventos").doc(eventId);

  await db.runTransaction(async tx => {
    const snap = await tx.get(requestRef);
    if (!snap.exists) throw new HttpsError("not-found", "No existe la solicitud.");
    const payment = snap.data();
    if (payment.status !== "awaiting_transfer" && payment.status !== "under_review") {
      throw new HttpsError("failed-precondition", "La solicitud no está lista para confirmar.");
    }
    const eventSnap = await tx.get(eventRef);
    if (!eventSnap.exists) throw new HttpsError("not-found", "El evento ya no existe.");

    tx.set(accessRef, {
      eventId,
      organizationId: payment.organizationId || null,
      status: "active",
      source: "manual_transfer",
      paymentRequestId: eventId,
      amount: payment.amount,
      currency: payment.currency || "MXN",
      activatedBy: request.auth.uid,
      activatedAt: FieldValue.serverTimestamp(),
      validUntil: null
    });
    tx.update(requestRef, {
      status: "approved",
      transferReference: transferReference || null,
      approvedBy: request.auth.uid,
      approvedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
    tx.update(eventRef, { accessStatus: "active" });
  });
  return { eventId, status: "approved", accessStatus: "active" };
});

exports.rejectManualTransfer = onCall(async request => {
  requireSuperAdmin(request);
  const eventId = String(request.data?.eventId || "").trim();
  const reason = String(request.data?.reason || "").trim().slice(0, 500);
  if (!eventId) throw new HttpsError("invalid-argument", "Falta eventId.");
  const ref = db.collection("eventAccessRequests").doc(eventId);
  await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw new HttpsError("not-found", "No existe la solicitud.");
    if (!["awaiting_quote", "awaiting_transfer", "under_review"].includes(snap.data().status)) {
      throw new HttpsError("failed-precondition", "La solicitud no puede rechazarse en su estado actual.");
    }
    tx.update(ref, {
      status: "rejected",
      rejectionReason: reason,
      rejectedBy: request.auth.uid,
      rejectedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    });
  });
  return { eventId, status: "rejected" };
});
