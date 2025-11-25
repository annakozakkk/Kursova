"use client";

import Link from "next/link";
import TrainerDetails from "@/components/features/Trainers/TrainerDetails/TrainerDetails";
import styles from "./TrainerDetailsPage.module.scss";
import TrainerScheduleList from "@/components/features/Trainers/TrainerScheduleList/TrainerScheduleList";
import TrainerTrainingsList from "@/components/features/Trainers/TrainerTrainingsList/TrainerTrainingsList";

const TrainerDetailsPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/trainers" className={styles.backLink}>
          ← Назад до списку тренерів
        </Link>
        <h1 className={styles.title}>Профіль тренера</h1>
      </div>
      <TrainerDetails />
      <TrainerScheduleList />
      <TrainerTrainingsList />
    </div>
  );
};

export default TrainerDetailsPage;
