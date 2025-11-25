"use client";

import { TrainingWithDetails } from "@/types/Training/Training";
import Button from "@/components/ui/Button/Button";
import styles from "./TrainingCard.module.scss";

interface TrainingCardProps {
  training: TrainingWithDetails;
  onBook: (training: TrainingWithDetails) => void;
  onViewBookings: (training: TrainingWithDetails) => void;
}

const TrainingCard = ({
  training,
  onBook,
  onViewBookings,
}: TrainingCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      weekday: "long",
    });
  };

  const formatTime = (time: string): string => {
    if (!time) return "";
    if (time.length === 5) return time;
    if (time.length >= 5) return time.substring(0, 5);
    return time;
  };

  const getTypeLabel = (type: string): string => {
    return type === "group" ? "Групове" : "Індивідуальне";
  };

  const isAvailable = (training: TrainingWithDetails): boolean => {
    return training.currentParticipants < training.maxParticipants;
  };

  return (
    <div className={styles.trainingCard}>
      <div className={styles.trainingHeader}>
        <span className={styles.trainingType}>
          {getTypeLabel(training.type)}
        </span>
        <span
          className={`${styles.availability} ${
            isAvailable(training) ? styles.available : styles.full
          }`}
        >
          {isAvailable(training)
            ? `Вільних місць: ${
                training.maxParticipants - training.currentParticipants
              }`
            : "Немає місць"}
        </span>
      </div>

      <div className={styles.trainingDate}>
        {formatDate(training.trainingDate)}
      </div>

      <div className={styles.trainingTime}>
        {formatTime(training.startTime)} - {formatTime(training.endTime)}
      </div>

      <div className={styles.trainingDetails}>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Тренер:</span>
          <span className={styles.detailValue}>
            {training.trainerName || "Невідомо"}
          </span>
        </div>
        {training.trainerSpecialization && (
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Спеціалізація:</span>
            <span className={styles.detailValue}>
              {training.trainerSpecialization}
            </span>
          </div>
        )}
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Зал:</span>
          <span className={styles.detailValue}>
            {training.hallName || "Невідомо"}
          </span>
        </div>
        <div className={styles.detailItem}>
          <span className={styles.detailLabel}>Учасники:</span>
          <span className={styles.detailValue}>
            {training.currentParticipants}/{training.maxParticipants}
          </span>
        </div>
      </div>

      <div className={styles.cardActions}>
        <Button
          variant="primary"
          onClick={() => onBook(training)}
          disabled={!isAvailable(training)}
          className={styles.bookButton}
        >
          {isAvailable(training) ? "Записатися" : "Немає місць"}
        </Button>
        <Button
          variant="primary"
          onClick={() => onViewBookings(training)}
          className={styles.viewBookingsButton}
        >
          Переглянути записи
        </Button>
      </div>
    </div>
  );
};

export default TrainingCard;
