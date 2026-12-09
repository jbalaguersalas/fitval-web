import { useEffect, useState } from "react";

type LoadingProps = {
  text: string;
};

// Render duerme la API gratuita: si tarda más de 5 segundos, explica por qué
export function Loading({ text }: LoadingProps) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className="loading">
      {text}
      {isSlow && " El servidor se está despertando: puede tardar hasta un minuto."}
    </p>
  );
}
