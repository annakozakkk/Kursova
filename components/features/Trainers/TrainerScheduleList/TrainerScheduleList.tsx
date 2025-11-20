"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import styles from "./TrainerScheduleList.module.scss";
import { TrainerSchedule } from "@/types/Trainer/Trainer";
import ScheduleForm from "../ScheduleForm/ScheduleForm";
import Button from "@/components/ui/Button/Button";
import { SubmitHandler } from "react-hook-form";
import { ScheduleFormDataType } from "../ScheduleForm/ScheduleFormSchema";

const TrainerScheduleList = () => {
  const params = useParams();
  const trainerId = params.id as string;
  const [schedules, setSchedules] = useState<TrainerSchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingSchedule, setEditingSchedule] =
    useState<TrainerSchedule | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/trainers/${trainerId}/schedules`);
      if (!response.ok) {
        throw new Error("Помилка завантаження графіку");
      }
      const data = await response.json();
      setSchedules(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Помилка завантаження даних");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (trainerId) {
      fetchSchedules();
    }
  }, [trainerId]);

  const getDayName = (dayOfWeek: number): string => {
    const days = [
      "Неділя",
      "Понеділок",
      "Вівторок",
      "Середа",
      "Четвер",
      "П'ятниця",
      "Субота",
    ];
    return days[dayOfWeek] || "";
  };

  const formatTimeForInput = (time: string): string => {
    if (!time) return "";
    if (time.length === 5) return time;
    if (time.length >= 5) return time.substring(0, 5);
    return time;
  };

  const handleScheduleSubmit: SubmitHandler<ScheduleFormDataType> = async (
    data
  ) => {
    setIsSubmitting(true);
    try {
      if (editingSchedule) {
        const response = await fetch(
          `/api/trainers/schedules/${editingSchedule.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              dayOfWeek: data.dayOfWeek,
              startTime: data.startTime,
              endTime: data.endTime,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Помилка оновлення графіку");
        }
      } else {
        const response = await fetch(`/api/trainers/${trainerId}/schedules`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error("Помилка створення графіку");
        }
      }

      setShowForm(false);
      setEditingSchedule(null);
      fetchSchedules();
    } catch (err: any) {
      console.error("Помилка:", err);
      alert(err.message || "Помилка збереження графіку");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSchedule = async (scheduleId: number) => {
    if (!confirm("Ви впевнені, що хочете видалити цей графік?")) {
      return;
    }

    try {
      const response = await fetch(`/api/trainers/schedules/${scheduleId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Помилка видалення графіку");
      }

      fetchSchedules();
    } catch (err: any) {
      console.error("Помилка:", err);
      alert(err.message || "Помилка видалення графіку");
    }
  };

  const handleEditSchedule = (schedule: TrainerSchedule) => {
    setEditingSchedule(schedule);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingSchedule(null);
  };

  if (loading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Графік роботи</h2>
        <Button
          variant="primary"
          onClick={() => {
            setEditingSchedule(null);
            setShowForm(true);
          }}
        >
          + Додати графік
        </Button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {showForm && (
        <div className={styles.formContainer}>
          <ScheduleForm
            scheduleData={
              editingSchedule
                ? {
                    id: editingSchedule.id,
                    dayOfWeek: editingSchedule.dayOfWeek,
                    startTime: formatTimeForInput(editingSchedule.startTime),
                    endTime: formatTimeForInput(editingSchedule.endTime),
                  }
                : undefined
            }
            onSubmit={handleScheduleSubmit}
            onClose={handleCloseForm}
            isLoading={isSubmitting}
          />
        </div>
      )}

      {schedules.length > 0 ? (
        <div className={styles.scheduleList}>
          {schedules.map((schedule) => (
            <div key={schedule.id} className={styles.scheduleItem}>
              <div className={styles.scheduleInfo}>
                <span className={styles.scheduleDay}>
                  {getDayName(schedule.dayOfWeek)}
                </span>
                <span className={styles.scheduleTime}>
                  {formatTimeForInput(schedule.startTime)} -{" "}
                  {formatTimeForInput(schedule.endTime)}
                </span>
              </div>
              <div className={styles.scheduleActions}>
                <Button
                  variant="primary"
                  onClick={() => handleEditSchedule(schedule)}
                >
                  Редагувати
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDeleteSchedule(schedule.id)}
                >
                  Видалити
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.noSchedule}>
          <p>Графік роботи не налаштовано</p>
        </div>
      )}
    </div>
  );
};

export default TrainerScheduleList;
