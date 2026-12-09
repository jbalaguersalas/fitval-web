import { useEffect, useState } from "react";
import type { Plan } from "../../app/types";

// Pide los planes una vez, al abrir la página
export function usePlans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/plans`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error ${response.status}`);
        }
        return response.json();
      })
      .then((data: Plan[]) => setPlans(data))
      .catch(() => setError("No se han podido cargar los planes."))
      .finally(() => setIsLoading(false));
  }, []);

  return { plans, isLoading, error };
}
