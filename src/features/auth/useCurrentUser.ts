import { useGetMeQuery } from "../../app/api";
import { useAppSelector } from "../../app/hooks";

// El usuario de la sesión. Sin token no se pregunta a la API
export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const { data: user, isLoading } = useGetMeQuery(token ?? "", { skip: !token });

  return {
    user: token ? user : undefined,
    isLoading: Boolean(token) && isLoading,
  };
}
