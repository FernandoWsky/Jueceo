import { eventAccessRepository } from "../repositories/event-access.repository.js";
import { ACCESS_STATUS } from "../config/constants.js";

export const eventAccessService = {
  get(eventId) {
    if (!eventId) throw new Error("Se requiere el identificador del evento.");
    return eventAccessRepository.get(eventId);
  },
  watch(eventId, callback, onError) {
    if (!eventId) throw new Error("Se requiere el identificador del evento.");
    return eventAccessRepository.watch(eventId, callback, onError);
  },
  isActive(access) {
    return Boolean(access && access.status === ACCESS_STATUS.ACTIVE);
  }
};
