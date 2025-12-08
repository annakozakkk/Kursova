"use client";

import { useState } from "react";
import Link from "next/link";
import TrainerForm from "@/components/features/Trainers/TrainerForm/TrainerForm";
import { TrainerFormDataType } from "@/components/features/Trainers/TrainerForm/TrainerFormSchema";
import TrainerList from "@/components/features/Trainers/TrainerList/TrainerList";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";

import styles from "./Trainers.module.scss";
import Button from "@/components/ui/Button/Button";

const TrainersPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSubmit = async (data: TrainerFormDataType) => {
    setLoading(true);

    try {
      const response = await fetch("/api/trainers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: data.fullName,
          specialization: data.specialization,
          phone: data.phone || null,
          email: data.email || null,
        }),
      });

      if (!response.ok) {
        setLoading(false);
        return;
      }

      setShowForm(false);
      setRefreshKey((prev) => prev + 1);
    } catch (error) {
      console.error("Помилка:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setShowForm(false);
  };

  return (
    <div className={styles.container}>
      <Breadcrumbs items={[{ label: "Тренери" }]} />
      <div className={styles.header}>
        <h1 className={styles.title}>Управління тренерами</h1>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Сховати форму" : "+ Додати тренера"}
        </Button>
      </div>

      {showForm && (
        <div className={styles.formContainer}>
          <h2 className={styles.formTitle}>Новий тренер</h2>
          <TrainerForm
            onSubmit={handleSubmit}
            onClose={handleClose}
            isLoading={loading}
          />
        </div>
      )}

      <TrainerList refreshKey={refreshKey} />
    </div>
  );
};

export default TrainersPage;
