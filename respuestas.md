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
