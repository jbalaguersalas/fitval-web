import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type { GymClass, NewGymClass, User } from "./types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL, // por ejemplo http://localhost:3000/api/v1
    // Con sesión, cada petición lleva "Authorization: Bearer <token>"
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
    // GET /classes?activity=yoga. Recibe el texto a buscar ("" = todas)
    getClasses: builder.query<GymClass[], string>({
      query: (activity) =>
        activity ? `/classes?activity=${encodeURIComponent(activity)}` : "/classes",
      providesTags: ["Class"],
    }),

    // GET /classes/2. El id es texto porque así llega de useParams
    getClass: builder.query<GymClass, string>({
      query: (id) => `/classes/${encodeURIComponent(id)}`,
      providesTags: ["Class"],
    }),

    // GET /auth/me: quién soy. Recibe el token solo para que cada sesión tenga su caché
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
      invalidatesTags: ["Class"], // el horario ha cambiado: RTK Query lo vuelve a pedir
    }),

    // DELETE /classes/:id (solo staff). Si la clase tiene reservas, la API responde 409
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
