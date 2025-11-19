"use client";

import styles from "./VisitStats.module.scss";

interface VisitStatsProps {
  totalVisits: number;
  uniqueClients: number;
}

const VisitStats = ({ totalVisits, uniqueClients }: VisitStatsProps) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Статистика за день</h2>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{totalVisits}</div>
          <div className={styles.statLabel}>Всього відвідувань</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{uniqueClients}</div>
          <div className={styles.statLabel}>Унікальних клієнтів</div>
        </div>
      </div>
    </div>
  );
};

export default VisitStats;
