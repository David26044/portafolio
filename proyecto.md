# MediTourism - Proyecto para Portafolio y Evolucion Tecnica

## Contexto

MediTourism es un backend REST para una plataforma de turismo medico. El sistema permite gestionar usuarios, autenticacion, verificacion por correo, clinicas, tratamientos, relacion clinica-tratamiento, reviews, comentarios, reportes, reglas de comunidad, usuarios bloqueados, notificaciones y formularios de contacto.

Este proyecto debe tratarse como el proyecto principal de portafolio. La idea no es solo "terminarlo", sino evolucionarlo por etapas tecnicas publicables: primero calidad y performance dentro del monolito, luego seguridad y pruebas, despues observabilidad, y finalmente una migracion gradual a microservicios.

## Stack actual

- Java 17
- Spring Boot 3.4.4
- Spring Web
- Spring Data JPA / Hibernate
- Spring Security
- JWT con `io.jsonwebtoken`
- PostgreSQL 16
- Flyway
- Spring Mail
- Spring Validation
- Spring Actuator
- Springdoc OpenAPI / Swagger UI
- Maven
- Docker Compose para PostgreSQL

## Estructura del backend

El codigo esta organizado por dominio dentro de `src/main/java/com/meditourism/meditourism`:

- `auth`: login, registro, cambio de contrasena, verificacion de email.
- `jwt`: generacion y validacion de tokens JWT.
- `config`: seguridad, CORS, beans de aplicacion e inicializacion.
- `user`: gestion de usuarios.
- `role`: roles.
- `clinic`: clinicas.
- `treatment`: tratamientos.
- `clinicTreatmen`: relacion entre clinicas y tratamientos.
- `review`: resenas de usuarios a clinicas.
- `comment`: comentarios y respuestas sobre resenas.
- `notification`: notificaciones internas.
- `blockedUser`: bloqueo de usuarios.
- `communityRule`: reglas de comunidad.
- `report`: reportes sobre reviews o comentarios.
- `contactForm`: formularios de contacto para tratamientos y clinicas.
- `email`: envio de correos.
- `exception`: excepciones y manejador global.

La base de datos se versiona con Flyway en:

- `src/main/resources/db/migration/V1__Init.sql`
- `src/main/resources/db/migration/V2__Insert.sql`

Tambien existen diagramas PlantUML en `diagrams/`.

## Modelo funcional resumido

- Un `User` tiene un `Role`.
- Un usuario puede crear `Review` sobre una `Clinic`.
- Una review puede tener `Comment`.
- Un comentario puede responder a otro comentario mediante `father_comment_id`.
- Una `Clinic` ofrece muchos `Treatment` mediante la tabla intermedia `clinic_treatment`.
- Un usuario puede enviar `ContactForm` asociado a tratamiento y clinica preferida.
- Un usuario puede recibir `Notification`.
- Un usuario puede ser bloqueado para restringir acciones sociales.
- Un usuario puede reportar reviews o comentarios por reglas de comunidad.

## Estado actual observado

El proyecto ya tiene una base fuerte para portafolio:

- CRUDs principales implementados.
- Autenticacion JWT.
- Verificacion de correo y recuperacion de contrasena.
- Seguridad con Spring Security.
- Migraciones Flyway.
- Documentacion OpenAPI en varios controladores.
- Docker Compose para PostgreSQL.
- Separacion por dominios.
- DTOs para respuestas.
- Excepciones personalizadas.

Pero tambien hay oportunidades importantes para mejorar antes de presentarlo como proyecto profesional.

## Riesgos y deuda tecnica prioritaria

### 1. Credenciales hardcodeadas

`application.properties` contiene credenciales de base de datos y correo. Antes de subir o mostrar el proyecto publicamente:

- Mover credenciales a variables de entorno.
- Crear `application-example.properties` sin secretos reales.
- Rotar la contrasena/app password del correo si ya fue expuesta.
- Evitar publicar secretos en commits.

### 2. Posibles problemas N+1

Hay endpoints que cargan listas de entidades y luego convierten a DTO accediendo relaciones lazy/eager de forma implicita.

Casos principales:

- `ReviewService.getAllReviews()` usa `reviewRepository.findAll()` y `ReviewResponseDTO` accede `entity.getUser()` y `entity.getClinic()`.
- `ReviewService.getReviewsByClinicId()` convierte reviews y tambien accede usuario/clinica.
- `CommentService.getAllComments()` convierte comentarios y accede usuario, review y comentario padre.
- `ContactFormService.getAllContactForms()` convierte formularios y accede usuario, tratamiento y clinica.

Mejora recomendada:

- Agregar queries con `JOIN FETCH` o `@EntityGraph`.
- Agregar tests que cuenten queries o reproduzcan el escenario.
- Medir antes/despues con logs SQL o datasource-proxy.
- Publicar en LinkedIn como: "Como detecte y resolvi un problema N+1 en Spring Boot + JPA".

### 3. Bug potencial en `CommentDTO`

El constructor `CommentDTO(CommentEntity entity)` hace:

```java
this.fatherId = entity.getFatherCommentEntity().getId();
```

Si el comentario no es una respuesta, `fatherCommentEntity` puede ser `null`, causando `NullPointerException`. Debe cambiarse a una lectura null-safe.

### 4. Query nativa con posible nombre de tabla incorrecto

En `ContactFormRepository.findTreatmentContactCounts()` la query usa `contact_form`, pero la tabla creada por Flyway es `contact_forms`. Esto puede romper el endpoint de conteos.

### 5. Query de ultimas reviews mejorable

`ReviewRepository.findTop3ByIdOrderByDesc()` usa JPQL con `LIMIT`, que no es portable en JPQL. Spring Data puede resolverlo mejor con:

```java
List<ReviewEntity> findTop3ByOrderByIdDesc();
```

o con `PageRequest`.

### 6. Validaciones incompletas

Varios DTOs tienen poca validacion o validaciones incorrectas para tipos numericos. Conviene revisar:

- `@NotNull` para IDs.
- `@NotBlank` para strings.
- rango de rating, por ejemplo `@Min(1)` y `@Max(5)`.
- email con `@Email`.
- password con reglas minimas.

### 7. Autorizacion inconsistente

Algunos endpoints documentan que requieren ADMIN, pero `SecurityConfig` permite publicamente rutas amplias como `/reviews/**`, `/clinics/**`, `/treatments/**` y `/clinics-treatments/**`. Hay que alinear:

- seguridad real,
- documentacion OpenAPI,
- reglas de negocio.

### 8. Uso extensivo de field injection

Se usa mucho `@Autowired` sobre campos. Para calidad profesional:

- migrar gradualmente a constructor injection,
- declarar dependencias `final`,
- facilitar tests unitarios.

### 9. Tests insuficientes

Solo se observa un test base de contexto. Para portafolio conviene agregar:

- tests unitarios de servicios,
- tests de repositorio con Testcontainers/PostgreSQL,
- tests de seguridad para endpoints,
- tests de integracion para flujos auth/reviews/comments/contact forms.

## Roadmap de mejoras para LinkedIn

### Fase 1 - Hardening inicial

Objetivo: dejar el proyecto presentable y seguro.

Tareas:

- Mover configuracion sensible a variables de entorno.
- Crear perfil `dev` y `test`.
- Agregar `application-example.properties`.
- Corregir `CommentDTO` null-safe.
- Corregir query `contact_forms`.
- Reemplazar `findTop3ByIdOrderByDesc`.
- Revisar permisos publicos vs privados.
- Ejecutar `mvn test` y dejar build estable.

Post sugerido:

"Converti mi backend Spring Boot de proyecto academico a base profesional: variables de entorno, correcciones de bugs, validaciones y seguridad alineada con reglas de negocio."

### Fase 2 - Solucion N+1 en JPA

Objetivo: demostrar criterio de performance backend.

Tareas:

- Identificar endpoints con N+1:
  - reviews listadas con usuario y clinica,
  - comentarios con usuario/review/padre,
  - formularios con usuario/tratamiento/clinica.
- Activar logs SQL de Hibernate en entorno local.
- Medir cantidad de queries antes.
- Implementar `@EntityGraph` o `JOIN FETCH`.
- Medir cantidad de queries despues.
- Agregar tests de repositorio o integracion que validen carga de relaciones.

Post sugerido:

"Detecte un problema N+1 en mi API Spring Boot con Hibernate. Pase de multiples queries por cada registro a consultas optimizadas con EntityGraph/Join Fetch."

### Fase 3 - Pruebas profesionales

Objetivo: demostrar calidad y mantenibilidad.

Tareas:

- Agregar Testcontainers con PostgreSQL.
- Crear tests de repositorio para queries criticas.
- Crear tests de servicios con Mockito.
- Crear tests de seguridad con `spring-security-test`.
- Cubrir flujos:
  - registro/login,
  - crear review,
  - comentar review,
  - bloquear usuario,
  - reportar contenido,
  - crear formulario de contacto.

Post sugerido:

"Agregue pruebas de integracion con PostgreSQL real usando Testcontainers para validar mi backend Spring Boot mas alla de mocks."

### Fase 4 - Observabilidad y operacion

Objetivo: mostrar mentalidad de produccion.

Tareas:

- Configurar Actuator de forma segura.
- Agregar health checks.
- Agregar metricas basicas.
- Agregar logs estructurados.
- Medir latencia en endpoints principales.
- Preparar Dockerfile para la app.
- Crear `docker-compose` con app + PostgreSQL.

Post sugerido:

"Prepare mi API Spring Boot para operar en un entorno real: health checks, metricas, logs y despliegue con Docker."

### Fase 5 - Diseno para microservicios

Objetivo: migrar con criterio, no solo separar carpetas.

Antes de extraer servicios, definir bounded contexts:

- Identity Service:
  - usuarios,
  - roles,
  - autenticacion,
  - JWT,
  - verificacion de correo.
- Catalog Service:
  - clinicas,
  - tratamientos,
  - relacion clinica-tratamiento.
- Community Service:
  - reviews,
  - comentarios,
  - reportes,
  - reglas de comunidad,
  - usuarios bloqueados.
- Contact/Lead Service:
  - formularios de contacto,
  - estadisticas por tratamiento.
- Notification Service:
  - notificaciones internas,
  - envio de email.

Tareas:

- Documentar dominios y ownership de datos.
- Separar paquetes por contexto antes de separar repositorios.
- Definir contratos REST entre servicios.
- Evitar joins entre bases de datos de servicios distintos.
- Agregar eventos para acciones como:
  - `UserRegistered`,
  - `ReviewCreated`,
  - `CommentCreated`,
  - `ContactFormSubmitted`,
  - `UserBlocked`.
- Introducir API Gateway solo cuando existan al menos dos servicios reales.

Post sugerido:

"Migre gradualmente mi monolito Spring Boot a una arquitectura de microservicios basada en bounded contexts, separando identidad, catalogo, comunidad y notificaciones."

## Primer backlog recomendado para Codex

Pedir a Codex trabajar en este orden:

1. Revisar y corregir bugs rapidos:
   - `CommentDTO` null-safe.
   - `ContactFormRepository` tabla `contact_forms`.
   - `ReviewRepository` top 3 sin JPQL con `LIMIT`.

2. Externalizar configuracion:
   - usar variables de entorno en `application.properties`,
   - crear `application-example.properties`,
   - documentar variables necesarias.

3. Resolver N+1 en reviews:
   - agregar `@EntityGraph` o `JOIN FETCH` para cargar `user` y `clinic`,
   - adaptar metodos del repository,
   - crear test o evidencia de queries antes/despues.

4. Resolver N+1 en comments:
   - cargar `userEntity`, `reviewEntity` y `fatherCommentEntity` cuando aplique,
   - evitar NPE en comentarios sin padre.

5. Resolver N+1 en contact forms:
   - cargar `user`, `treatment` y `preferredClinic`.

6. Agregar pruebas:
   - minimo una prueba de integracion para reviews,
   - una prueba para comments sin padre,
   - una prueba para conteo de formularios por tratamiento.

7. Alinear seguridad:
   - revisar endpoints publicos,
   - agregar `@PreAuthorize` donde aplique,
   - actualizar documentacion OpenAPI para que coincida con la seguridad real.

## Prompt sugerido para pasar a Codex

Usa este texto como prompt inicial:

```text
Estoy trabajando en MediTourism, un backend Spring Boot 3.4.4 con Java 17, PostgreSQL, Flyway, Spring Security, JWT, Spring Mail, Actuator y OpenAPI. Es mi proyecto principal de portafolio.

Lee `proyecto.md` completo antes de tocar codigo. Quiero evolucionar el proyecto por etapas publicables en LinkedIn. Primero necesito mejorar calidad interna y performance del monolito.

Prioridad actual:
1. Corregir bugs rapidos detectados:
   - `CommentDTO(CommentEntity)` debe manejar comentarios sin padre sin lanzar NullPointerException.
   - `ContactFormRepository.findTreatmentContactCounts()` debe usar la tabla real `contact_forms`.
   - `ReviewRepository.findTop3ByIdOrderByDesc()` debe reemplazarse por una solucion compatible con Spring Data/JPA sin `LIMIT` dentro de JPQL.
2. Revisar problemas N+1 en endpoints de reviews, comments y contact forms.
3. Proponer e implementar la primera optimizacion N+1 en reviews usando `@EntityGraph` o `JOIN FETCH`.
4. Agregar pruebas relevantes si el proyecto lo permite.
5. No revertir cambios existentes que no hayas hecho.

Antes de cambiar archivos, revisa la estructura actual y dime brevemente el plan. Luego implementa, ejecuta tests y resume cambios con rutas de archivos.
```

## Criterios de calidad para futuros cambios

- No agregar funcionalidades grandes sin prueba o evidencia manual.
- Preferir cambios pequenos, medibles y publicables.
- Mantener el monolito limpio antes de extraer microservicios.
- No migrar a microservicios solo por moda; primero estabilizar dominio, contratos y datos.
- Cada post de LinkedIn debe tener:
  - problema concreto,
  - evidencia antes,
  - solucion implementada,
  - resultado despues,
  - aprendizaje tecnico.

## Comandos utiles

```bash
docker compose up -d
./mvnw test
./mvnw spring-boot:run
```

Swagger UI deberia estar disponible bajo el context path configurado:

```text
http://localhost:8080/system/api/swagger-ui/index.html
```

## Nota importante de seguridad

Antes de publicar el repositorio o mostrarlo en LinkedIn, revisar historial de Git y rotar cualquier secreto que haya estado en archivos versionados. En especial, credenciales de correo, contrasenas de base de datos y claves JWT deben vivir fuera del codigo fuente.
