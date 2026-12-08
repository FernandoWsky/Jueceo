# Hoja de ruta de migración

## Fase 0 — Base segura
- [x] Crear rama de trabajo `reestructuracion` desde `main`.
- [x] Añadir documentación inicial de arquitectura SaaS y acceso por evento.
- [ ] Respaldar y mapear el modelo Firestore actual.
- [ ] Identificar todas las funciones, listeners y flujos de `app.js`.

## Fase 1 — Modularización sin cambio funcional
- [ ] Configurar ES Modules y un punto de entrada nuevo, manteniendo una ruta de reversión.
- [ ] Extraer inicialización Firebase una sola vez.
- [ ] Extraer utilidades puras y probar equivalencia.
- [ ] Extraer repositorios Firestore.
- [ ] Extraer servicios de autenticación, eventos, atletas, jueces y resultados.
- [ ] Migrar pantallas por dominio sin alterar su comportamiento.

## Fase 2 — Multi-organización
- [ ] Definir organizaciones y membresías.
- [ ] Añadir roles y permisos por organización.
- [ ] Adaptar eventos para pertenecer a una organización.
- [ ] Migrar/relacionar los datos existentes sin perder historial.
- [ ] Probar aislamiento entre dos organizaciones.

## Fase 3 — Acceso y venta por evento
- [ ] Definir catálogo/precio y política comercial.
- [ ] Seleccionar proveedor de pagos.
- [ ] Implementar creación de órdenes y webhook verificado.
- [ ] Activar acceso por evento desde backend.
- [ ] Añadir panel de compras, estado de pago y administración de accesos.
- [ ] Probar pagos aprobados, rechazados, duplicados, reembolsos y webhooks repetidos.

## Fase 4 — Operación SaaS
- [ ] Ranking público aislado y publicación controlada.
- [ ] Historial de eventos y atletas.
- [ ] Auditoría de acciones administrativas.
- [ ] Monitoreo, respaldos y control de costos.
- [ ] Pruebas de carga y seguridad.

## Criterio para retirar código legado

No eliminar `app.js` ni cambiar el punto de entrada hasta que las pantallas y operaciones equivalentes estén migradas y probadas. No cambiar reglas Firestore en producción sin pruebas en Emulator Suite y respaldo.
