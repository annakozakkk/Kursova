"use client";

import { useEffect, useState } from "react";
import { TrainingWithDetails } from "@/types/Training/Training";
import Button from "@/components/ui/Button/Button";
import styles from "./TrainingBookingsModal.module.scss";

interface TrainingBooking {
  id: number;
  trainingId: number;
  clientId: number;
  bookingDate: string;
  status: string;
  clientName?: string;
  clientPhone?: string;
}

interface TrainingBookingsModalProps {
  training: TrainingWithDetails;
  onClose: () => void;
  onBookingCancelled: () => void;
}

const TrainingBookingsModal = ({
  training,
  onClose,
  onBookingCancelled,
}: TrainingBookingsModalProps) => {
  const [bookings, setBookings] = useState<TrainingBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/trainings/${training.id}/bookings`);
      if (!response.ok) {
        throw new Error("Помилка завантаження записів");
      }
      const data = await response.json();
      setBookings(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Помилка завантаження даних");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [training.id]);

  const handleCancelBooking = async (bookingId: number) => {
    if (!confirm("Ви впевнені, що хочете скасувати цей запис?")) {
      return;
    }

    setCancellingId(bookingId);
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Помилка скасування запису");
      }

      await fetchBookings();
      onBookingCancelled();
    } catch (err: any) {
      setError(err.message || "Помилка скасування запису");
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>Записи на тренування</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>

        <div className={styles.modalContent}>
          <div className={styles.trainingInfo}>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Дата:</span>
              <span className={styles.infoValue}>
                {new Date(training.trainingDate).toLocaleDateString("uk-UA")}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Час:</span>
              <span className={styles.infoValue}>
                {training.startTime} - {training.endTime}
              </span>
            </div>
            <div className={styles.infoRow}>
              <span className={styles.infoLabel}>Учасники:</span>
              <span className={styles.infoValue}>
                {training.currentParticipants}/{training.maxParticipants}
              </span>
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          {loading ? (
            <div className={styles.loading}>Завантаження...</div>
          ) : bookings.length > 0 ? (
            <div className={styles.bookingsList}>
              <h3 className={styles.listTitle}>Записані клієнти:</h3>
              {bookings.map((booking) => (
                <div key={booking.id} className={styles.bookingItem}>
                  <div className={styles.bookingInfo}>
                    <div className={styles.clientName}>
                      {booking.clientName || "Невідомо"}
                    </div>
                    {booking.clientPhone && (
                      <div className={styles.clientPhone}>
                        {booking.clientPhone}
                      </div>
                    )}
                    <div className={styles.bookingDate}>
                      Записано: {formatDate(booking.bookingDate)}
                    </div>
                  </div>
                  <Button
                    variant="danger"
                    onClick={() => handleCancelBooking(booking.id)}
                    disabled={cancellingId === booking.id}
                  >
                    {cancellingId === booking.id ? "Скасування..." : "Скасувати"}
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noBookings}>
              <p>Немає записів на це тренування</p>
            </div>
          )}
        </div>

        <div className={styles.modalFooter}>
          <Button variant="primary" onClick={onClose}>
            Закрити
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrainingBookingsModal;

