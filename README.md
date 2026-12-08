# Jueceo

Aplicación para gestión y jueceo de competencias deportivas. La versión actual continúa funcionando con `index.html`, `app.js`, `config.js` y `style.css`.

## Dirección del producto

Jueceo evolucionará gradualmente hacia un SaaS multi-organización con:
- Organizaciones (gimnasios y promotores independientes).
- Eventos independientes que pueden habilitarse mediante compra de acceso.
- Jueces asignados por evento.
- Atletas, inscripciones, categorías y resultados separados por evento.
- Rankings públicos y consulta de resultados.
- Administración y trazabilidad de operaciones.

## Estado de la reestructuración

Esta rama prepara la arquitectura y documentación. No reemplaza aún el código de producción ni migra datos de Firebase. Consulta:
- [Arquitectura SaaS](docs/SAAS_ARCHITECTURE.md)
- [Modelo de eventos y accesos](docs/EVENT_ACCESS_AND_SALES.md)
- [Plan de migración](docs/MIGRATION_ROADMAP.md)

## Regla de trabajo

Migrar por etapas pequeñas, conservar las funciones existentes y validar cada etapa antes de retirar código legado.
