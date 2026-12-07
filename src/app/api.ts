import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type { GymClass, NewGymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api", // dónde se guarda la caché en el store
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL, // la API de NestJS, por ejemplo http://localhost:3000/api/v1
    // Si hay sesión, cada petición lleva la cabecera Authorization: Bearer <token>
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Class"],
  endpoints: (builder) => ({
    // GET /classes o GET /classes?activity=yoga (la API busca un trozo del texto)
    // <lo que devuelve, lo que recibe>: devuelve un array de clases, recibe el texto a buscar
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),

    // GET /classes/2. Recibe el id como string (así llega de useParams)
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${encodeURIComponent(id)}`,
      providesTags: ["Class"],
    }),

    // ¿Quién soy? GET /auth/me con el token en la cabecera. Devuelve { id, email, role }.
    // Recibe el token solo para que la caché sea distinta para cada sesión
    getMe: builder.query<User, string>({
      query: () => "/auth/me",
    }),

    // POST /auth/register. El rol no se envía: la API crea siempre socios (member)
    register: builder.mutation<User, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),

    // POST /classes (solo staff)
    createClass: builder.mutation<GymClass, NewGymClass>({
      query: (newClass) => ({ url: "/classes", method: "POST", body: newClass }),
      invalidatesTags: ["Class"], // el horario está viejo: RTK Query lo vuelve a pedir
    }),

    // DELETE /classes/:id (solo staff). Con reservas, la API responde 409
    deleteClass: builder.mutation<GymClass, number>({
      query: (id) => ({ url: `/classes/${id}`, method: "DELETE" }),
      invalidatesTags: ["Class"],
    }),
  }),
});

export const {
  useGetClassesQuery,
  useGetClassQuery,
  useGetMeQuery,
  useLazyGetMeQuery,
  useRegisterMutation,
  useCreateClassMutation,
  useDeleteClassMutation,
} = api;
