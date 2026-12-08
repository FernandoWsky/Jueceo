export const COLLECTIONS = Object.freeze({
  EVENTS: "eventos",
  PAYMENT_REQUESTS: "eventAccessRequests",
  EVENT_ACCESS: "eventAccess"
});
export const PAYMENT_STATUS = Object.freeze({
  AWAITING_QUOTE: "awaiting_quote",
  AWAITING_TRANSFER: "awaiting_transfer",
  UNDER_REVIEW: "under_review",
  APPROVED: "approved",
  REJECTED: "rejected"
});
export const ACCESS_STATUS = Object.freeze({
  ACTIVE: "active",
  SUSPENDED: "suspended",
  EXPIRED: "expired"
});
export const DEFAULT_CURRENCY = "MXN";
