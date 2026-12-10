import { useSearchParams } from "react-router";
import { useGetClassesQuery } from "../../app/api";
import { Loading } from "../../components/ui/Loading";
import { ClassCard } from "./ClassCard";
import styles from "./ClassesPage.module.css";

export function ClassesPage() {
  // La búsqueda va en la URL: así se puede compartir o recargar
  const [searchParams, setSearchParams] = useSearchParams();
  const activity = searchParams.get("activity") ?? "";

  const { data: classes = [], isLoading, isError } = useGetClassesQuery(activity);

  function updateSearch(text: string) {
    // Con el buscador vacío, la URL queda limpia (sin ?activity=)
    setSearchParams(text ? { activity: text } : {});
  }

  return (
    <>
      <div className={styles.toolbar}>
        <h1>Horario de clases</h1>
        <div className={styles.search}>
          <label htmlFor="activity">Buscar actividad</label>
          <input
            id="activity"
            type="search"
            placeholder="yoga, spinning..."
            value={activity}
            onChange={(event) => updateSearch(event.target.value)}
          />
        </div>
      </div>

      {isLoading && <Loading text="Cargando clases..." />}
      {isError && <p className="error">No se han podido cargar las clases.</p>}
      {!isLoading && !isError && classes.length === 0 && (
        <p>No hay clases de «{activity}». Prueba con otra actividad.</p>
      )}

      <div className={styles.list}>
        {classes.map((gymClass) => (
          <ClassCard key={gymClass.id} gymClass={gymClass} />
        ))}
      </div>
    </>
  );
}
