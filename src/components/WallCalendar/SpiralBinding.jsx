import styles from './SpiralBinding.module.css';

export default function SpiralBinding() {
  const rings = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div className={styles.spiralContainer}>
      <div className={styles.spiralBar} />
      <div className={styles.rings}>
        {rings.map((i) => (
          <div key={i} className={styles.ring}>
            <div className={styles.ringInner} />
          </div>
        ))}
      </div>
    </div>
  );
}
