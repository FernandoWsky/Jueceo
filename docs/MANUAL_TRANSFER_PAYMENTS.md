# Pagos manuales de acceso a eventos

## Decisión de esta etapa
Jueceo no procesa dinero ni se conecta a una pasarela. El cliente transfiere directamente al responsable de Jueceo y el responsable confirma el abono después de revisarlo en su banco.

## Estados
- `awaiting_quote`: el organizador solicitó activar el evento; falta definir el importe.
- `awaiting_transfer`: el superadministrador ya fijó el importe; el cliente puede transferir.
- `under_review`: reservado para una futura carga de comprobantes o revisión interna.
- `approved`: transferencia confirmada y acceso concedido.
- `rejected`: solicitud rechazada.

## Separación de registros
- `eventAccessRequests/{eventId}`: solicitud y seguimiento administrativo del pago.
- `eventAccess/{eventId}`: derecho efectivo de operar el evento.
- `eventos/{eventId}.accessStatus`: indicador de compatibilidad/consulta para el evento actual.

El documento de acceso es la fuente de verdad para la habilitación. El indicador en el evento es una proyección para facilitar consultas.

## Límites deliberados
- No se ha fijado una tarifa: el superadministrador registra el importe para cada solicitud.
- No se han guardado CLABE, cuenta, banco ni instrucciones; se agregarán cuando el propietario defina qué datos compartir.
- No hay vencimiento automático, reembolso ni renovación.
- No se carga comprobante dentro de la aplicación. La confirmación se hace después de verificar la transferencia por fuera.
- El estado `under_review` queda reservado para una futura carga de comprobantes o revisión interna.
- La estructura de pagos se mantiene independiente del proveedor para poder añadir una pasarela en el futuro.

## Integración pendiente
Los módulos están creados pero todavía no se importan desde `app.js` ni desde `index.html`. Esto es intencional: no se ha tocado el punto de entrada ni las pantallas existentes. Antes de conectarlos se deben configurar Functions, desplegar reglas seguras y probar el flujo en emuladores.
