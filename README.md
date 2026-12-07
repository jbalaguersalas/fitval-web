# FitVal web

La web del gimnasio FitVal, hecha con React, TypeScript y Vite. Los socios ven los planes y el horario de clases, y el personal (staff) crea y borra clases desde su panel.

- Redux Toolkit y RTK Query para los datos y la sesión.
- React Router para las páginas (`/`, `/classes`, `/classes/:id`, `/login`, `/register`, `/staff`).
- React Hook Form y Zod para los formularios.
- CSS Modules para los estilos.
- Vitest y Testing Library para los tests.

**Web publicada:** https://fitval-jbalaguer.netlify.app (conectada con la API de Render: https://api-gimnasio-fitval.onrender.com/api/v1).

La primera parte, solo con json-server, está en la etiqueta [`v1-json-server`](../../tree/v1-json-server).

## Cómo arrancarla

Con la API de NestJS ([api-gimnasio-fitval](https://github.com/jbalaguersalas/api-gimnasio-fitval)) arrancada en el puerto 3000:

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api/v1
npm run dev            # la web, en http://localhost:5173
```

Para trabajar sin la API, con json-server (como en la primera parte), pon `VITE_API_URL=http://localhost:3001` en el `.env`, arranca `npm run api` en otra terminal y vuelve a la versión `v1-json-server`, que es la que habla con json-server.

Usuarios de prueba de `db.json` (solo json-server):

| Correo | Contraseña | Rol |
|---|---|---|
| `staff@fitval.es` | `staff1234` | staff |
| `lucia@gym.com` | `lucia1234` | socio |

Si `db.json` se llena de pruebas, cópiale encima `db.initial.json`.

Otros comandos:

```bash
npm run lint      # oxlint
npm run build     # comprueba los tipos y genera dist/
npx vitest run    # pasa los tests una vez
```

## Capturas

### Planes

![Planes](docs/img/01_planes.png)

### Horario buscando `yoga`

![Horario con yoga](docs/img/02_clases_yoga.png)

### Detalle de una clase

![Detalle](docs/img/03_detalle.png)

### Login con la contraseña mal

![Login](docs/img/04_login.png)

### Registro con una contraseña demasiado corta

![Registro](docs/img/05_registro.png)

### Panel del personal

![Panel](docs/img/06_panel.png)
