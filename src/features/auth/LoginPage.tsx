import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useLazyGetMeQuery } from "../../app/api";
import { getErrorMessage } from "../../app/apiError";
import { useAppDispatch } from "../../app/hooks";
import { loggedIn } from "./authSlice";
import { login } from "./authService";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [getMe] = useLazyGetMeQuery();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    // Sin datos, ni llamamos a la API
    if (!email.trim() || !password) {
      setError("Escribe el correo y la contraseña.");
      return;
    }

    setLoading(true);
    try {
      const token = await login(email.trim(), password);
      dispatch(loggedIn(token));
      // El login solo da el token: quién soy (y mi rol) lo dice /me
      const user = await getMe(token).unwrap();
      navigate(user.role === "staff" ? "/staff" : "/classes");
    } catch (err) {
      setError(err instanceof Error ? err.message : getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Entrar</h1>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <label htmlFor="email">Correo</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </button>
      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </form>
  );
}
