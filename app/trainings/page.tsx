"use client";

import TrainingsList from "@/components/features/Trainings/TrainingsList/TrainingsList";
import styles from "./TrainingsPage.module.scss";

const TrainingsPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Тренування</h1>
      </div>
      <TrainingsList />
    </div>
  );
};

export default TrainingsPage;
