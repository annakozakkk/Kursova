"use client";

import TrainingsList from "@/components/features/Trainings/TrainingsList/TrainingsList";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./TrainingsPage.module.scss";

const TrainingsPage = () => {
  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Тренування" }]} />
      <div className={styles.header}>
        <h1 className={styles.title}>Тренування</h1>
      </div>
      <TrainingsList />
    </div>
  );
};

export default TrainingsPage;
