"use client";

import Link from "next/link";
import TrainerDetails from "@/components/features/Trainers/TrainerDetails/TrainerDetails";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "./TrainerDetailsPage.module.scss";
import TrainerScheduleList from "@/components/features/Trainers/TrainerScheduleList/TrainerScheduleList";
import TrainerTrainingsList from "@/components/features/Trainers/TrainerTrainingsList/TrainerTrainingsList";

const TrainerDetailsPage = () => {
  return (
    <div className={styles.container}>
      <Breadcrumbs 
        items={[
          { label: "Тренери", href: "/trainers" },
          { label: "Профіль тренера" }
        ]} 
      />
      <div className={styles.header}>
        <h1 className={styles.title}>Профіль тренера</h1>
      </div>
      <TrainerDetails />
      <TrainerScheduleList />
      <TrainerTrainingsList />
    </div>
  );
};

export default TrainerDetailsPage;
