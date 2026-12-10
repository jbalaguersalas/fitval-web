import styles from "./SpotsBadge.module.css";

type SpotsBadgeProps = {
  spots: number;
};

// Con 3 plazas o menos, la etiqueta se pinta en naranja (clase few)
export function SpotsBadge({ spots }: SpotsBadgeProps) {
  const className = spots <= 3 ? `${styles.badge} ${styles.few}` : styles.badge;
  return <span className={className}>{spots} plazas</span>;
}
