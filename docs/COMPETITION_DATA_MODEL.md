# Modelo de datos de competencias de Jueceo

> Estado: diseño inicial basado en la estructura actual del repositorio y en las reglas del dominio confirmadas por el usuario. No representa todavía una migración ejecutada en Firestore.

## 1. Jerarquía del dominio

La jerarquía funcional es:

```text
Organización
└── Competencia / Evento
    ├── Categorías
    │   ├── Atletas inscritos
    │   └── Rutinas propias de la categoría
    │       └── Ejercicios / bloques de ejecución
    └── Resultados
```

- **Organización:** gimnasio, club, grupo de personas u organizador independiente.
- **Evento:** una competencia concreta organizada por una organización. Una organización puede tener varias competencias.
- **Categoría:** división dentro de un evento (por nivel, edad, rama u otros criterios definidos por el organizador).
- **Rutina:** configuración de ejercicios y reglas correspondiente a una categoría. Normalmente no se comparte entre categorías porque se adapta al nivel de cada una.
- **Participación:** inscripción de un atleta en una categoría de un evento.
- **Resultado:** registro de lo que ocurrió en una participación al ejecutar una rutina.

No confundir categoría con evento ni con rutina.

## 2. Modelo objetivo propuesto

```text
users/{uid}

organizations/{orgId}
  members/{uid}

  events/{eventId}
    categories/{categoryId}
      routines/{routineId}
        exercises/{exerciseId}

    registrations/{registrationId}
    judges/{uid}
    results/{resultId}

eventAccess/{eventId}
paymentRequests/{eventId}
```

### Responsabilidades

- La organización es propietaria de la competencia.
- El evento pertenece a una sola organización.
- Las categorías existen dentro de un evento.
- Las rutinas pertenecen a una categoría; no se presupone que sean reutilizables entre categorías.
- La inscripción vincula a un atleta con una categoría concreta del evento.
- El resultado se guarda a nivel del evento y referencia la categoría, la inscripción, el atleta y la rutina que lo originaron.
- El ranking público debe ser una proyección explícita de resultados publicados; no se debe hacer pública toda la colección privada de resultados.
- El acceso comercial se asocia al evento completo, no a cada categoría, sujeto a confirmación final de la política comercial.

## 3. Resultado: referencias mínimas

Cada resultado deberá poder identificar, como mínimo:

- `organizationId`
- `eventId`
- `categoryId`
- `registrationId`
- `athleteId`
- `routineId`
- `judgeUid`
- datos propios de la ejecución: repeticiones, tiempo, nulas, rupturas, penalizaciones, puntuación, estado y marcas de tiempo, según el formato de la rutina.

No se fija aún si un resultado representa un intento, una ronda, una ejecución completa o el acumulado de varias ejecuciones. Esa regla debe definirse con el usuario antes de cerrar el esquema y los identificadores.

## 4. Correspondencia con el sistema actual

El código actual usa colecciones planas:

| Colección actual | Uso observado | Destino conceptual |
|---|---|---|
| `eventos` | Competencias actuales | `organizations/{orgId}/events/{eventId}` |
| `pruebas` | Documentos llamados “categorías”; contienen nombre, puntuación y `bloques` | `events/{eventId}/categories/{categoryId}` y sus rutinas |
| `atletas` | Perfil del atleta con `evento` y `cat` como texto | Perfil global y `registrations` por evento/categoría |
| `resultados` | Capturas asociadas a `evento`, `pruebaId`, `atletaId` y `bloque` | `events/{eventId}/results/{resultId}` |
| `jueces` | Perfil global de juez | Perfil global y asignación por evento |

Observaciones verificadas en el código:
- La administración muestra secciones separadas para Atletas, Categorías, Resultados y Jueces.
- El documento de categoría actual guarda una lista `bloques`; cada bloque tiene tipo (Time Cap, AMRAP o Sin tiempo), parámetros y ejercicios en `rutina`.
- El atleta guarda `cat` como texto, no como referencia a un documento de categoría.
- El juez guarda resultados en `resultados` usando un identificador construido a partir de categoría/prueba, atleta y bloque.
- El ranking actual calcula resultados agrupando capturas por atleta y categoría/prueba.

Por tanto, no se debe migrar literalmente el nombre de la colección `pruebas` como si cada documento fuera una rutina: hoy esos documentos representan lo que la interfaz llama **categorías**, y sus bloques contienen la configuración de ejecución.

## 5. Estrategia de migración

1. Mantener las colecciones actuales funcionando durante la transición.
2. Respaldar Firestore y documentar consultas, identificadores y reglas actuales.
3. Crear organizaciones y membresías; asignar cada evento existente a una organización sin perder su ID.
4. Convertir las categorías actuales (`pruebas`) en documentos `categories`, conservando inicialmente sus IDs.
5. Convertir `atletas.cat` de texto a referencias de participación solo después de resolver posibles duplicados y atletas que participen en más de una categoría.
6. Migrar resultados conservando IDs y referencias a su categoría, participación y rutina/bloque de origen.
7. Ejecutar validaciones y pruebas de aislamiento antes de cambiar lecturas de la aplicación.
8. Mantener una ruta de reversión; no borrar colecciones antiguas durante la primera migración.

## 6. Decisiones pendientes antes del esquema definitivo

- Si un atleta puede inscribirse en más de una categoría dentro del mismo evento.
- Si cada rutina produce un resultado final o puede contener varios intentos/rondas por atleta.
- Cómo se calcula la clasificación de la categoría y, cuando aplique, la clasificación general del evento.
- Si las rutinas se modelan como una lista de rutinas independientes o como bloques consecutivos de una misma prueba. El código actual utiliza bloques; la terminología deportiva final debe confirmarla el usuario.
- Confirmar que la activación comercial habilita el evento completo.

## 7. Restricciones de implementación

- No cambiar `main.js`, `app.js`, `index.html`, `style.css` ni `config.js` durante esta etapa.
- No cambiar reglas Firestore ni desplegar Cloud Functions sin respaldo y pruebas en Firebase Emulator Suite.
- No modificar la interfaz actual.
- No declarar terminada una migración hasta verificar datos, permisos, consultas y rankings.
