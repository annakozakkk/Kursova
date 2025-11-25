"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import styles from "./TrainerTrainingsList.module.scss";
import { TrainingWithDetails } from "@/types/Training/Training";
import TrainingForm from "@/components/features/Trainings/TrainingForm/TrainingForm";
import Button from "@/components/ui/Button/Button";
import { SubmitHandler } from "react-hook-form";
import { TrainingFormDataType } from "@/components/features/Trainings/TrainingForm/TrainingFormSchema";

const TrainerTrainingsList = () => {
  const params = useParams();
  const trainerId = params.id as string;
  const [trainings, setTrainings] = useState<TrainingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTraining, setEditingTraining] =
    useState<TrainingWithDetails | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchTrainings = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/trainers/${trainerId}/trainings`);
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
    if (trainerId) {
      fetchTrainings();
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

  const formatTime = (time: string): string => {
    if (!time) return "";
    if (time.length === 5) return time;
    if (time.length >= 5) return time.substring(0, 5);
    return time;
  };

  const getTypeLabel = (type: string): string => {
    return type === "group" ? "Групове" : "Індивідуальне";
  };

  const handleTrainingSubmit: SubmitHandler<TrainingFormDataType> = async (
    data
  ) => {
    setIsSubmitting(true);
    try {
      if (editingTraining) {
        const response = await fetch(
          `/api/trainers/${trainerId}/trainings/${editingTraining.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              hallId: data.hallId,
              type: data.type,
              trainingDate: data.trainingDate,
              startTime: data.startTime,
              endTime: data.endTime,
              maxParticipants: data.maxParticipants,
            }),
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Помилка оновлення тренування");
        }
      } else {
        const response = await fetch(`/api/trainers/${trainerId}/trainings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...data,
            trainerId: parseInt(trainerId),
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Помилка створення тренування");
        }
      }

      setShowForm(false);
      setEditingTraining(null);
      fetchTrainings();
    } catch (err: any) {
      console.error("Помилка:", err);
      alert(err.message || "Помилка збереження тренування");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTraining = async (trainingId: number) => {
    if (!confirm("Ви впевнені, що хочете видалити це тренування?")) {
      return;
    }

    try {
      const response = await fetch(
        `/api/trainers/${trainerId}/trainings/${trainingId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Помилка видалення тренування");
      }

      fetchTrainings();
    } catch (err: any) {
      console.error("Помилка:", err);
      alert(err.message || "Помилка видалення тренування");
    }
  };

  const handleEditTraining = (training: TrainingWithDetails) => {
    setEditingTraining(training);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTraining(null);
  };

  if (loading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Тренування</h2>
        <Button
          variant="primary"
          onClick={() => {
            setEditingTraining(null);
            setShowForm(true);
          }}
        >
          + Додати тренування
        </Button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {showForm && (
        <div className={styles.formContainer}>
          <TrainingForm
            trainingData={
              editingTraining
                ? {
                    id: editingTraining.id,
                    hallId: editingTraining.hallId,
                    type: editingTraining.type,
                    trainingDate: editingTraining.trainingDate.split("T")[0],
                    startTime: formatTime(editingTraining.startTime),
                    endTime: formatTime(editingTraining.endTime),
                    maxParticipants: editingTraining.maxParticipants,
                  }
                : undefined
            }
            trainerId={parseInt(trainerId)}
            onSubmit={handleTrainingSubmit}
            onClose={handleCloseForm}
            isLoading={isSubmitting}
          />
        </div>
      )}

      {trainings.length > 0 ? (
        <div className={styles.trainingsList}>
          {trainings.map((training) => (
            <div key={training.id} className={styles.trainingItem}>
              <div className={styles.trainingInfo}>
                <div className={styles.trainingHeader}>
                  <span className={styles.trainingType}>
                    {getTypeLabel(training.type)}
                  </span>
                  <span className={styles.trainingDate}>
                    {formatDate(training.trainingDate)}
                  </span>
                </div>
                <div className={styles.trainingDetails}>
                  <span className={styles.trainingTime}>
                    {formatTime(training.startTime)} -{" "}
                    {formatTime(training.endTime)}
                  </span>
                  <span className={styles.trainingHall}>
                    Зал: {training.hallName || "Невідомо"}
                  </span>
                  <span className={styles.trainingParticipants}>
                    Учасники: {training.currentParticipants}/
                    {training.maxParticipants}
                  </span>
                </div>
              </div>
              <div className={styles.trainingActions}>
                <Button
                  variant="primary"
                  onClick={() => handleEditTraining(training)}
                >
                  Редагувати
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDeleteTraining(training.id)}
                >
                  Видалити
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.noTrainings}>
          <p>Тренування не додані</p>
        </div>
      )}
    </div>
  );
};

export default TrainerTrainingsList;

