"use client";

import { useEffect, useState } from "react";
import { TrainingWithDetails } from "@/types/Training/Training";
import TrainingBookingModal from "../TrainingBookingModal/TrainingBookingModal";
import TrainingBookingsModal from "../TrainingBookingsModal/TrainingBookingsModal";
import Button from "@/components/ui/Button/Button";
import styles from "./TrainingsList.module.scss";

const TrainingsList = () => {
  const [trainings, setTrainings] = useState<TrainingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTraining, setSelectedTraining] =
    useState<TrainingWithDetails | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showBookingsModal, setShowBookingsModal] = useState(false);
  const [selectedTrainingForBookings, setSelectedTrainingForBookings] =
    useState<TrainingWithDetails | null>(null);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/trainings");
      if (!response.ok) {
        throw new Error("Помилка завантаження тренувань");
      }
      const data = await response.json();
      setTrainings(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Помилка завантаження даних");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainings();
  }, []);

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

  const handleBookTraining = (training: TrainingWithDetails) => {
    setSelectedTraining(training);
    setShowBookingModal(true);
  };

  const handleBookingSuccess = () => {
    setShowBookingModal(false);
    setSelectedTraining(null);
    fetchTrainings();
  };

  const handleCloseModal = () => {
    setShowBookingModal(false);
    setSelectedTraining(null);
  };

  const handleViewBookings = (training: TrainingWithDetails) => {
    setSelectedTrainingForBookings(training);
    setShowBookingsModal(true);
  };

  const handleCloseBookingsModal = () => {
    setShowBookingsModal(false);
    setSelectedTrainingForBookings(null);
  };

  const handleBookingCancelled = () => {
    fetchTrainings();
  };

  if (loading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  return (
    <div className={styles.container}>
      {error && <div className={styles.error}>{error}</div>}

      {trainings.length > 0 ? (
        <div className={styles.trainingsGrid}>
          {trainings.map((training) => (
            <div key={training.id} className={styles.trainingCard}>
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
                {formatTime(training.startTime)} -{" "}
                {formatTime(training.endTime)}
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
                  onClick={() => handleBookTraining(training)}
                  disabled={!isAvailable(training)}
                  className={styles.bookButton}
                >
                  {isAvailable(training) ? "Записатися" : "Немає місць"}
                </Button>
                <Button
                  variant="primary"
                  onClick={() => handleViewBookings(training)}
                  className={styles.viewBookingsButton}
                >
                  Переглянути записи
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.noTrainings}>
          <p>Тренування не знайдено</p>
        </div>
      )}

      {showBookingModal && selectedTraining && (
        <TrainingBookingModal
          training={selectedTraining}
          onClose={handleCloseModal}
          onSuccess={handleBookingSuccess}
        />
      )}

      {showBookingsModal && selectedTrainingForBookings && (
        <TrainingBookingsModal
          training={selectedTrainingForBookings}
          onClose={handleCloseBookingsModal}
          onBookingCancelled={handleBookingCancelled}
        />
      )}
    </div>
  );
};

export default TrainingsList;
