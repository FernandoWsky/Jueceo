// Fachada del flujo de transferencia. No contiene interfaz ni altera pantallas.
// Puede conectarse más adelante a una pantalla existente desde el punto de entrada.
import { paymentService } from "../../services/payment.service.js";
import { eventAccessService } from "../../services/event-access.service.js";

export const eventPaymentFlow = {
  requestActivation: eventId => paymentService.requestEventActivation(eventId),
  setQuote: (eventId, amountMXN, note) => paymentService.quoteEvent(eventId, amountMXN, note),
  confirmTransfer: (eventId, reference) => paymentService.confirmTransfer(eventId, reference),
  rejectTransfer: (eventId, reason) => paymentService.rejectTransfer(eventId, reason),
  getRequest: async eventId => {
    const { paymentRequestRepository } = await import("../../repositories/payment-request.repository.js");
    return paymentRequestRepository.getByEvent(eventId);
  },
  getAccess: eventId => eventAccessService.get(eventId),
  watchAccess: (eventId, callback, onError) => eventAccessService.watch(eventId, callback, onError)
};
