# Arquitectura SaaS propuesta

## 1. Principios

1. Multi-tenant: toda información privada pertenece a una organización o a un evento.
2. Aislamiento: una organización no puede leer ni modificar datos privados de otra.
3. Acceso temporal por evento: comprar/habilitar un evento no concede acceso a todos los eventos de la organización.
4. Identidad global: una cuenta de usuario puede participar en varias organizaciones y eventos.
5. Público separado: rankings y páginas públicas exponen únicamente datos expresamente publicados.
6. Backend confiable: pagos, activación de accesos y operaciones privilegiadas se validan del lado servidor.
7. Migración gradual: el sistema actual permanece funcionando mientras se extraen módulos.

## 2. Capas

- `features/`: pantallas y flujos de cada área.
- `services/`: casos de uso y reglas de negocio.
- `repositories/`: lectura y escritura de datos.
- `core/`: estado de sesión, navegación, permisos y suscripciones.
- `components/`: componentes de interfaz reutilizables.
- `utils/`: funciones puras sin acceso directo a Firebase.
- `config/`: inicialización y configuración.
- `functions/`: backend confiable para pagos, activación y tareas privilegiadas.

Flujo esperado: vista/feature -> service -> repository -> Firebase. Las vistas no deben ejecutar consultas Firestore directamente.

## 3. Estructura objetivo del frontend

```
js/
  main.js
  config/
    firebase.js
    constants.js
  core/
    app-state.js
    router.js
    auth-listener.js
    permissions.js
    subscriptions.js
  services/
    auth.service.js
    organization.service.js
    event.service.js
    event-access.service.js
    payment.service.js
    athlete.service.js
    judge.service.js
    registration.service.js
    result.service.js
    ranking.service.js
  repositories/
    organization.repository.js
    membership.repository.js
    event.repository.js
    event-access.repository.js
    payment.repository.js
    athlete.repository.js
    judge.repository.js
    registration.repository.js
    result.repository.js
    ranking.repository.js
  features/
    auth/
    organizations/
    events/
    event-sales/
    registrations/
    athletes/
    judges/
    judge-console/
    results/
    public/
    billing/
    superadmin/
  components/
  utils/
functions/
  src/
    payments/
    event-access/
    events/
    ranking/
    admin/
tests/
  unit/
  firestore-rules/
  integration/
docs/
```

Esta es una estructura objetivo, no una instrucción para crear módulos vacíos ni mover todo de golpe. Cada módulo se implementará cuando se haya identificado su equivalente real en el código actual.

## 4. Modelo conceptual de datos

- `users/{uid}`: identidad global y datos básicos de cuenta.
- `organizations/{orgId}`: organización, propietario y configuración.
- `organizations/{orgId}/members/{uid}`: membresía y rol dentro de esa organización.
- `organizations/{orgId}/events/{eventId}`: evento perteneciente a una organización.
- `.../categories/{categoryId}`: categorías del evento.
- `.../registrations/{registrationId}`: inscripción de atleta en ese evento.
- `.../judges/{uid}`: jueces asignados al evento y permisos operativos.
- `.../results/{resultId}`: resultados y capturas de jueces.
- `.../publicRanking/{entryId}`: proyección publicada para consulta pública.
- `eventAccess/{accessId}`: derecho de acceso adquirido/habilitado a un evento.
- `payments/{paymentId}`: referencia y estado de pago, sin almacenar datos de tarjeta.

El esquema es conceptual. Antes de implementarlo se mapearán las colecciones actuales y consultas reales para evitar romper compatibilidad o generar lecturas costosas.

## 5. Roles

Roles de organización: `owner`, `admin`, `staff`.

Roles de evento: `event_admin`, `judge`, `athlete`, `public`.

El superadministrador de la plataforma debe ser un rol privilegiado validado en backend/custom claims; no depender de comparar un correo en el navegador.

## 6. Seguridad

- Denegar por defecto.
- Validar pertenencia a organización y asignación al evento en reglas y backend.
- No confiar en `orgId`, `eventId`, rol, precio ni estado de pago enviados por el cliente sin validación.
- No permitir que el cliente active su propio acceso después de pagar.
- Separar documentos públicos de documentos privados.
- Probar reglas con Firebase Emulator Suite antes de publicar.
- No reemplazar las reglas actuales hasta tener inventario de colecciones, respaldo y pruebas de aislamiento.

## 7. Límites de responsabilidad

El frontend muestra y captura información. El backend verifica pagos, concede accesos, aplica permisos privilegiados y actualiza proyecciones públicas. Los repositorios encapsulan las consultas; los servicios coordinan las operaciones de negocio.
