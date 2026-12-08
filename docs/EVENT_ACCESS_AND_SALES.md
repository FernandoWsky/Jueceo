# Eventos, venta de accesos y activación

## Objetivo comercial

Una organización puede crear varios eventos. Cada evento se administra y habilita de forma independiente. La modalidad comercial principal prevista es cobrar por evento, no exigir una mensualidad como condición para organizar competencias.

## Entidades distintas

- Evento: competencia con fechas, sede, disciplinas, categorías y estado.
- Oferta de acceso: producto/precio que permite habilitar la operación de un evento.
- Pago: intento/transacción registrado con el proveedor.
- Acceso: derecho que habilita funciones administrativas y operativas para un evento.
- Inscripción: participación de un atleta en un evento; no equivale al acceso del organizador.

No confundir el pago del organizador por habilitar el evento con el pago de inscripción de un atleta. Son flujos comerciales diferentes y deben modelarse por separado si ambos se ofrecen.

## Flujo propuesto para el organizador

1. Crear borrador del evento.
2. Completar datos y configuración.
3. Ver el resumen del evento y la oferta aplicable.
4. Iniciar pago mediante proveedor externo.
5. El proveedor notifica el resultado al backend mediante webhook verificado.
6. El backend valida la transacción y crea/actualiza el acceso del evento.
7. El evento pasa a estado habilitado.
8. Los administradores asignan jueces y gestionan inscripciones.
9. Al terminar, el evento pasa a completado y conserva resultados e historial.

El navegador nunca debe marcar un pago como exitoso ni conceder acceso por sí solo.

## Estados sugeridos

Evento: `draft`, `pending_payment`, `active`, `in_progress`, `completed`, `cancelled`, `expired`.

Pago: `created`, `pending`, `approved`, `rejected`, `refunded`, `chargeback`.

Acceso: `pending`, `active`, `suspended`, `expired`, `revoked`.

Los estados finales y reglas de transición deben quedar centralizados en servicios/backend.

## Acceso por evento

El derecho de acceso debe estar ligado a `orgId` y `eventId`, con fechas y referencia de pago. Los jueces reciben asignaciones por evento; no heredan automáticamente permisos de administrador de la organización.

## Modelo de documentos propuesto

- `organizations/{orgId}/events/{eventId}`: datos y estado del evento.
- `eventAccess/{accessId}`: `orgId`, `eventId`, `status`, `startsAt`, `endsAt`, `paymentId`, `provider`, `createdAt`.
- `payments/{paymentId}`: `orgId`, `eventId`, `provider`, `providerReference`, `amount`, `currency`, `status`, marcas de tiempo.
- `organizations/{orgId}/events/{eventId}/registrations/{registrationId}`: atleta e inscripción.
- `organizations/{orgId}/events/{eventId}/judges/{uid}`: asignación y permisos del juez.

Los identificadores y la ubicación definitiva de colecciones se decidirán tras revisar los datos y consultas actuales.

## Pendientes de decisión antes de cobrar

- Precio fijo por evento, paquetes o niveles según funciones.
- Duración del acceso y tratamiento de reprogramaciones.
- Política de cancelación, reembolso y contracargos.
- Si habrá comisión o costo separado por inscripción de atletas.
- Proveedor de pagos y países/monedas iniciales.
- Quién es el vendedor legal y responsable fiscal.
- Qué funciones quedan disponibles en eventos expirados (por ejemplo, consulta histórica y ranking público).

No se debe integrar un proveedor ni publicar precios hasta cerrar estas decisiones.
