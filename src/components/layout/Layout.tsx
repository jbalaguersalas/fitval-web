import { Outlet } from "react-router";
import { Header } from "./Header";

// Lo que comparten todas las páginas: la cabecera y, debajo, la página actual
export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
