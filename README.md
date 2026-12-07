# FitVal web

La web del gimnasio FitVal, hecha con React, TypeScript y Vite. Los socios ven los planes y el horario de clases, y el personal (staff) crea y borra clases desde su panel.

- Redux Toolkit y RTK Query para los datos y la sesión.
- React Router para las páginas (`/`, `/classes`, `/classes/:id`, `/login`, `/register`, `/staff`).
- React Hook Form y Zod para los formularios.
- CSS Modules para los estilos.
- Vitest y Testing Library para los tests.

## Cómo arrancarla

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3001
npm run api            # json-server con db.json, en el puerto 3001 (en otra terminal)
npm run dev            # la web, en http://localhost:5173
```

Usuarios de prueba de `db.json`:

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
