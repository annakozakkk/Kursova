"use client";

import { useEffect, useState, useMemo } from "react";
import { TrainingWithDetails } from "@/types/Training/Training";
import TrainingBookingModal from "../TrainingBookingModal/TrainingBookingModal";
import TrainingBookingsModal from "../TrainingBookingsModal/TrainingBookingsModal";
import TrainingCard from "../TrainingCard/TrainingCard";
import TrainingFilters from "../TrainingFilters/TrainingFilters";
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

  // Filter states
  const [filterType, setFilterType] = useState<string>("");
  const [filterSpecialization, setFilterSpecialization] = useState<string>("");
  const [filterTrainer, setFilterTrainer] = useState<string>("");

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

  // Filter trainings
  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      if (filterType && training.type !== filterType) {
        return false;
      }
      if (
        filterSpecialization &&
        training.trainerSpecialization !== filterSpecialization
      ) {
        return false;
      }
      if (filterTrainer && training.trainerName !== filterTrainer) {
        return false;
      }
      return true;
    });
  }, [trainings, filterType, filterSpecialization, filterTrainer]);

  const handleClearFilters = () => {
    setFilterType("");
    setFilterSpecialization("");
    setFilterTrainer("");
  };

  if (loading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  return (
    <div className={styles.container}>
      {error && <div className={styles.error}>{error}</div>}

      {trainings.length > 0 && (
        <TrainingFilters
          trainings={trainings}
          filterType={filterType}
          filterSpecialization={filterSpecialization}
          filterTrainer={filterTrainer}
          filteredCount={filteredTrainings.length}
          onFilterTypeChange={setFilterType}
          onFilterSpecializationChange={setFilterSpecialization}
          onFilterTrainerChange={setFilterTrainer}
          onClearFilters={handleClearFilters}
        />
      )}

      {filteredTrainings.length > 0 ? (
        <div className={styles.trainingsGrid}>
          {filteredTrainings.map((training) => (
            <TrainingCard
              key={training.id}
              training={training}
              onBook={handleBookTraining}
              onViewBookings={handleViewBookings}
            />
          ))}
        </div>
      ) : trainings.length > 0 ? (
        <div className={styles.noTrainings}>
          <p>Тренування не знайдено за обраними фільтрами</p>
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
