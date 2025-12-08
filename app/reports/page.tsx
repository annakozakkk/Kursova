"use client";

import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./Reports.module.scss"

const ReportsPage = () => {
  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Звіти" }]} />
      <h1 className={styles.title}>Звіти</h1>
      
      <div className={styles.reportGrid}>
        <Link href="/reports/clients" className={styles.reportCard}>
          <h2>Активність клієнтів</h2>
          <p>Список клієнтів із зазначенням кількості відвідувань</p>
        </Link>

        <Link href="/reports/revenue" className={styles.reportCard}>
          <h2>Доходи клубу</h2>
          <p>Звіт про доходи за місяць або рік</p>
        </Link>

        <Link href="/reports/utilization" className={styles.reportCard}>
          <h2>Завантаженість</h2>
          <p>Завантаженість тренерів та залів у різні дні</p>
        </Link>
      </div>
    </div>
  );
};

export default ReportsPage;
