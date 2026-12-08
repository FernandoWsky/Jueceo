# Pruebas

- `unit/`: reglas de negocio y utilidades puras.
- `firestore-rules/`: permisos y aislamiento multi-organización/evento con Firebase Emulator Suite.
- `integration/`: flujos completos de creación de evento, asignación de juez, captura de resultados y acceso por evento.

Las reglas de producción no se modificarán hasta que existan pruebas para usuarios de organizaciones distintas y roles distintos.
