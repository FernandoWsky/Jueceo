# Pagos por transferencia manual

Implementación inicial sin pasarela. La solicitud y el acceso se guardan por separado.

## Flujo implementado
1. Un administrador del evento llama a `requestEventActivation`.
2. Se crea o reutiliza `eventAccessRequests/{eventId}` en `awaiting_quote`.
3. El superadministrador fija el importe con `setTransferQuote`; pasa a `awaiting_transfer`.
4. El cliente transfiere por fuera de Jueceo y te notifica.
5. Tras verificar el abono en tu banco, el superadministrador llama a `confirmManualTransfer`.
6. La función crea `eventAccess/{eventId}` activo y actualiza `eventos/{eventId}.accessStatus`.
7. `rejectManualTransfer` permite rechazar solicitudes pendientes.

No se captura ni almacena información bancaria ni comprobantes todavía. La referencia es opcional y solo sirve como dato de conciliación.

## Seguridad
Las operaciones privilegiadas se ejecutan en Cloud Functions. El backend valida la sesión, el administrador del evento y la identidad del superadministrador. No conceder acceso escribiendo desde el navegador.

## Pendiente antes de producción
- Configurar `JUECEO_SUPERADMIN_EMAIL`.
- Definir precios, datos bancarios, vigencia, reembolsos y reactivaciones.
- Diseñar y probar reglas Firestore y Storage.
- Configurar Firebase Functions y Emulator Suite.
- Añadir una interfaz administrativa sin alterar las pantallas actuales.
