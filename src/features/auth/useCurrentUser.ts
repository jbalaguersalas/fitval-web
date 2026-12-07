import { useGetMeQuery } from "../../app/api";
import { useAppSelector } from "../../app/hooks";

// El usuario de la sesión. Si hay token, se lo pide a la API (/me); si no, no pide nada
export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const { data: user, isLoading } = useGetMeQuery(token ?? "", { skip: !token });

  return {
    token,
    user: token ? user : undefined,
    isLoading: Boolean(token) && isLoading,
  };
}
