"use client";

import HallList from "@/components/features/Halls/HallList/HallList";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./Halls.module.scss";

const HallsPage = () => {
  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Зали" }]} />
      <div className={styles.header}>
        <h1 className={styles.title}>Зали</h1>
      </div>
      <HallList />
    </div>
  );
};

export default HallsPage;
