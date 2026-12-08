import { db } from "../config/firebase.js";
import { COLLECTIONS } from "../config/constants.js";

export const eventAccessRepository = {
  async get(eventId) {
    const snap = await db.collection(COLLECTIONS.EVENT_ACCESS).doc(eventId).get();
    return snap.exists ? { id: snap.id, ...snap.data() } : null;
  },
  watch(eventId, callback, onError = console.error) {
    return db.collection(COLLECTIONS.EVENT_ACCESS).doc(eventId).onSnapshot(
      snap => callback(snap.exists ? { id: snap.id, ...snap.data() } : null),
      onError
    );
  }
};
