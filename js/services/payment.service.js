import { paymentRequestRepository } from "../repositories/payment-request.repository.js";
import { PAYMENT_STATUS } from "../config/constants.js";

export const paymentService = {
  async requestEventActivation(eventId) {
    if (!eventId) throw new Error("Se requiere el identificador del evento.");
    return paymentRequestRepository.requestActivation(eventId);
  },
  async quoteEvent(eventId, amountMXN, note = "") {
    const amount = Number(amountMXN);
    if (!eventId || !Number.isFinite(amount) || amount <= 0) {
      throw new Error("Indica un evento y un importe válido en MXN.");
    }
    return paymentRequestRepository.setQuote(eventId, amount, String(note).trim());
  },
  async confirmTransfer(eventId, reference = "") {
    if (!eventId) throw new Error("Se requiere el identificador del evento.");
    return paymentRequestRepository.confirmTransfer(eventId, String(reference).trim());
  },
  async rejectTransfer(eventId, reason = "") {
    if (!eventId) throw new Error("Se requiere el identificador del evento.");
    return paymentRequestRepository.rejectTransfer(eventId, String(reason).trim());
  },
  canSubmitTransfer(request) {
    return Boolean(request && request.status === PAYMENT_STATUS.AWAITING_TRANSFER);
  }
};
