const payments = require("./payments/manual-transfer");

exports.requestEventActivation = payments.requestEventActivation;
exports.setTransferQuote = payments.setTransferQuote;
exports.confirmManualTransfer = payments.confirmManualTransfer;
exports.rejectManualTransfer = payments.rejectManualTransfer;
