"use client";

import { useEffect, useState } from "react";
import { TrainingWithDetails } from "@/types/Training/Training";
import Button from "@/components/ui/Button/Button";
import Select from "@/components/ui/Select/Select";
import styles from "./TrainingBookingModal.module.scss";

interface TrainingBookingModalProps {
  training: TrainingWithDetails;
  onClose: () => void;
  onSuccess: () => void;
}

interface Client {
  id: number;
  fullName: string;
  phone: string;
}

const TrainingBookingModal = ({
  training,
  onClose,
  onSuccess,
}: TrainingBookingModalProps) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [loadingClients, setLoadingClients] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        setLoadingClients(true);
        const response = await fetch("/api/clients");
        if (response.ok) {
          const data = await response.json();
          setClients(data);
        }
      } catch (error) {
        console.error("Помилка завантаження клієнтів:", error);
      } finally {
        setLoadingClients(false);
      }
    };

    fetchClients();
  }, []);

  const clientOptions = clients.map((client) => ({
    value: String(client.id),
    label: `${client.fullName} (${client.phone})`,
  }));

  const handleSubmit = async () => {
    if (!selectedClientId) {
      setError("Оберіть клієнта");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/trainings/${training.id}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientId: parseInt(selectedClientId),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Помилка створення запису");
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message || "Помилка створення запису");
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Запис на тренування</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>

        <div className={styles.modalContent}>
          <div className={styles.trainingInfo}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Дата:</span>
              <span className={styles.infoValue}>
                {formatDate(training.trainingDate)}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Час:</span>
              <span className={styles.infoValue}>
                {formatTime(training.startTime)} -{" "}
                {formatTime(training.endTime)}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Тренер:</span>
              <span className={styles.infoValue}>
                {training.trainerName || "Невідомо"}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Зал:</span>
              <span className={styles.infoValue}>
                {training.hallName || "Невідомо"}
              </span>
            </div>
          </div>

          <div className={styles.formSection}>
            <Select
              selectLabel="Оберіть клієнта"
              options={clientOptions}
              value={
                clientOptions.find(
                  (option) => option.value === selectedClientId
                ) || null
              }
              onChange={(option) => setSelectedClientId(option.value as string)}
              placeholder={
                loadingClients ? "Завантаження..." : "Оберіть клієнта"
              }
              disabled={loadingClients}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}
        </div>

        <div className={styles.modalFooter}>
          <Button variant="danger" onClick={onClose} disabled={loading}>
            Скасувати
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={loading || !selectedClientId}
          >
            {loading ? "Запис..." : "Записати"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrainingBookingModal;
