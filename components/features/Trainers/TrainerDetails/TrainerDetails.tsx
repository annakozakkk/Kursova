"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import styles from "./TrainerDetails.module.scss";
import { TrainerDetailsData } from "@/types/Trainer/Trainer";

const TrainerDetails = () => {
  const params = useParams();
  const trainerId = params.id as string;
  const [trainerData, setTrainerData] = useState<TrainerDetailsData | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrainerDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/trainers/${trainerId}`);
      if (!response.ok) {
        throw new Error("Тренер не знайдено");
      }
      const data = await response.json();
      setTrainerData(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Помилка завантаження даних");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (trainerId) {
      fetchTrainerDetails();
    }
  }, [trainerId]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  if (loading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  if (error || !trainerData) {
    return (
      <div>
        {error && <div className={styles.error}>{error}</div>}
        {!trainerData && !error && (
          <div className={styles.error}>Тренер не знайдено</div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Інформація про тренера</h2>
      <div className={styles.infoGrid}>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>ПІБ:</span>
          <span className={styles.infoValue}>
            {trainerData.trainer.fullName}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Спеціалізація:</span>
          <span className={styles.infoValue}>
            {trainerData.trainer.specialization}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Телефон:</span>
          <span className={styles.infoValue}>
            {trainerData.trainer.phone || "-"}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Email:</span>
          <span className={styles.infoValue}>
            {trainerData.trainer.email || "-"}
          </span>
        </div>
        <div className={styles.infoItem}>
          <span className={styles.infoLabel}>Дата додавання:</span>
          <span className={styles.infoValue}>
            {formatDate(trainerData.trainer.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TrainerDetails;
