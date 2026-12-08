import { db, functions } from "../config/firebase.js";
import { COLLECTIONS } from "../config/constants.js";

const requestCollection = () => db.collection(COLLECTIONS.PAYMENT_REQUESTS);

export const paymentRequestRepository = {
  async getByEvent(eventId) {
    const snap = await requestCollection().doc(eventId).get();
    return snap.exists ? { id: snap.id, ...snap.data() } : null;
  },
  watchByEvent(eventId, callback, onError = console.error) {
    return requestCollection().doc(eventId).onSnapshot(
      snap => callback(snap.exists ? { id: snap.id, ...snap.data() } : null),
      onError
    );
  },
  async requestActivation(eventId) {
    const call = functions.httpsCallable("requestEventActivation");
    return (await call({ eventId })).data;
  },
  async setQuote(eventId, amountMXN, note = "") {
    const call = functions.httpsCallable("setTransferQuote");
    return (await call({ eventId, amountMXN, note })).data;
  },
  async confirmTransfer(eventId, transferReference = "") {
    const call = functions.httpsCallable("confirmManualTransfer");
    return (await call({ eventId, transferReference })).data;
  },
  async rejectTransfer(eventId, reason = "") {
    const call = functions.httpsCallable("rejectManualTransfer");
    return (await call({ eventId, reason })).data;
  }
};
