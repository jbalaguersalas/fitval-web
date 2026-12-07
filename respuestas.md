# Respuestas

## Pregunta 1

Con el `_redirects`, en `/lo-que-sea` se ve la web con la cabecera y "Página no encontrada": Netlify devuelve siempre `index.html` y es React Router quien decide que esa ruta no existe. Sin el `_redirects`, Netlify buscaría un fichero `lo-que-sea` en `dist`, no lo encontraría y daría su propia página de error `404`, sin llegar a cargar React.

## Pregunta 2

El `setTimeout` seguiría vivo aunque `Loading` ya no estuviera en pantalla y, a los 5 segundos, haría `setSlow(true)` sobre un componente desmontado. Es trabajo inútil y una fuga: si se repite, se acumulan temporizadores que no sirven para nada.

## Pregunta 3

Al recargar, el buscador sigue con `yoga` y salen las mismas clases, porque el texto está en la URL (`?activity=yoga`). Al ir atrás, el texto va quitando letras, porque cada cambio de la búsqueda es una entrada en el historial. Con un `useState` se perdería al recargar (el estado vuelve a `""`) y el botón Atrás no cambiaría la búsqueda, te sacaría de la página.

## Pregunta 4

La segunda vez no sale ninguna petición (o solo las de los textos nuevos). RTK Query guarda en caché el resultado de cada argumento (`"s"`, `"sp"`, `"spi"`, `"spin"`) y, si ya lo tiene, lo devuelve sin volver a pedirlo a la API.

## Pregunta 5

Sí, sigo dentro: en `localStorage` está la clave `token` con `token-fake-2`, y el store lo carga al arrancar. Ese token no le serviría a una API de verdad porque es un texto inventado que cualquiera puede escribir: no está firmado, no caduca y la API no puede comprobar que lo haya emitido ella.

## Pregunta 6

Sí, el Crossfit se borra: `curl` llama directamente a la API y se salta la web. `ProtectedRoute` solo esconde la página en el navegador, no impide las peticiones. Quien tiene que proteger el borrado de verdad es la API, comprobando el token y el rol en cada petición (en mi API de NestJS, `AuthGuard` y `StaffGuard`).

## Pregunta 7

Lo hace RTK Query. `getClasses` dice con `providesTags: ["Class"]` que sus datos son de tipo `Class`, y `createClass` dice con `invalidatesTags: ["Class"]` que, al terminar, esos datos están viejos. RTK Query vuelve a pedir solo las queries con esa etiqueta que estén en uso, y la tabla y el horario se actualizan sin que yo escriba nada.

## Pregunta 8

Sin `enableCors`, en la consola sale:

```text
Access to fetch at 'http://localhost:3000/api/v1/plans' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

La API sí recibe la petición y responde (en Red se ve la respuesta con su código), pero sin la cabecera `Access-Control-Allow-Origin`. Quien la bloquea es el **navegador**: no deja que el JavaScript de una web (`localhost:5173`) lea la respuesta de otro origen (`localhost:3000`) si ese origen no lo permite. Postman no es un navegador y no aplica la política CORS, por eso allí funciona.

## Pregunta 9

El token de mi API solo lleva `{ "sub": 1, "iat": ..., "exp": ... }`: el id del usuario, cuándo se creó y cuándo caduca. No lleva ni el correo ni el rol. Por eso hace falta `GET /auth/me`: la web necesita saber quién soy y si soy staff para la cabecera y para `ProtectedRoute`, y la API lo mira en la base de datos con el id del token. Así, si a alguien le cambian el rol, se nota sin volver a entrar.

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Al cambiar a `http://localhost:3000/api`, todas las páginas en rojo y `404` en Red | Mi API tiene versiones en la URL (`defaultVersion: '1'`): las rutas son `/api/v1/...` | `VITE_API_URL=http://localhost:3000/api/v1` en `.env` y `.env.example` | Sin IA: lo vi comparando la URL de Red con el Swagger |
| Buscar "yoga" daba las 7 clases (`200`) | Mi API filtra con `?activity=`; `activity:contains` es sintaxis de json-server y la API lo ignora | `getClasses` en `src/app/api.ts` | "¿Por qué no filtra?" pasándole el endpoint y el `@Query('activity')` del controlador. Buena a la primera |
| Login: "Error 404" (`GET /api/v1/users?email=...`) | La API no tiene `/users`: el login es `POST /auth/login` y devuelve solo `{ accessToken }` | `src/features/auth/authService.ts` (POST con el body y `401` → "Correo o contraseña incorrectos.") | Le pasé el error, el `authService` y el `AuthController`. Me explicó el flujo token → `/auth/me`. Buena a la primera |
| Después de entrar, la cabecera no salía con el usuario (`404` en `/users/1`) | `getMe` seguía pidiendo `/users/:id` del login falso | `getMe` en `src/app/api.ts` pide `/auth/me` (el token va en `prepareHeaders`) y quité el `transformResponse` | Sin IA |
| Crear cuenta: `404` en `POST /users` y después `400`: `property role should not exist` | La ruta es `POST /auth/register` y el `RegisterDto` solo acepta `email` y `password` (`forbidNonWhitelisted`). El rol lo decide la API | `register` en `src/app/api.ts`: nueva URL y sin `role` en el body | Le pasé el DTO y el error. Buena a la primera |
| Crear una clase: `400`: `property trainerName should not exist` | El `CreateClassDto` solo acepta `trainerId`; el nombre lo saca la API de la tabla de monitores | `src/features/staff/CreateClassForm.tsx` y `NewGymClass` en `src/app/types.ts` | Sin IA: el mensaje ya decía qué sobraba |
| Borrar con la sesión antigua: `401` "Token no válido" | Seguía guardado `token-fake-1` de json-server, que no es un JWT de mi API | Salir y volver a entrar (ningún cambio de código) | Sin IA |
| Nada fallaba, pero en Red los `id` llegaban como números (`"id": 1`) | PostgreSQL usa `SERIAL`; json-server los guardaba como texto | `src/app/types.ts` (`id: number`) y `deleteClass` recibe un `number` | Sin IA: lo vi en la respuesta de Red |
