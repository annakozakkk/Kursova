"use client";

import { useState, useEffect } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import styles from "../Reports.module.scss";

interface TrainerUtilization {
  trainerId: number;
  trainerName: string;
  specialization: string;
  trainingCount: number;
  totalParticipants: number;
}

interface HallUtilization {
  hallId: number;
  hallName: string;
  capacity: number;
  trainingCount: number;
  totalParticipants: number;
}

interface UtilizationData {
  trainers: TrainerUtilization[];
  halls: HallUtilization[];
}

const UtilizationReportPage = () => {
  const [data, setData] = useState<UtilizationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/reports/utilization?date=${date}`);
      const result = await response.json();
      if (result.success) {
        setData(result.data);
      }
    } catch (error) {
      console.error("Error fetching report:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [date]);

  if (loading) return <div className={styles.container}>Завантаження...</div>;

  return (
    <div className={styles.container}>
      <Breadcrumbs 
        items={[
          { label: "Звіти", href: "/reports" },
          { label: "Завантаженість" }
        ]} 
      />
      <h1 className={styles.title}>Звіт: Завантаженість тренерів та залів</h1>

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label>Дата:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      {data && (
        <>
          <div className={styles.section}>
            <h2>Тренери</h2>
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ПІБ</th>
                    <th>Спеціалізація</th>
                    <th>Кількість тренувань</th>
                    <th>Всього учасників</th>
                  </tr>
                </thead>
                <tbody>
                  {data.trainers.map((trainer) => (
                    <tr key={trainer.trainerId}>
                      <td>{trainer.trainerName}</td>
                      <td>{trainer.specialization}</td>
                      <td>{trainer.trainingCount}</td>
                      <td>{trainer.totalParticipants}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.section}>
            <h2>Зали</h2>
            <div className={styles.tableContainer}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Назва</th>
                    <th>Місткість</th>
                    <th>Кількість тренувань</th>
                    <th>Всього учасників</th>
                    <th>Завантаженість</th>
                  </tr>
                </thead>
                <tbody>
                  {data.halls.map((hall) => (
                    <tr key={hall.hallId}>
                      <td>{hall.hallName}</td>
                      <td>{hall.capacity}</td>
                      <td>{hall.trainingCount}</td>
                      <td>{hall.totalParticipants}</td>
                      <td>
                        {hall.capacity > 0
                          ? `${((hall.totalParticipants / hall.capacity) * 100).toFixed(1)}%`
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UtilizationReportPage;
