import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./TrainerList.module.scss";
import { TrainerListData } from "@/types/Trainer/Trainer";

interface TrainerListProps {
  refreshKey?: number;
}

const TrainerList = ({ refreshKey }: TrainerListProps) => {
  const [trainers, setTrainers] = useState<TrainerListData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchTrainers = async () => {
    try {
      const response = await fetch("/api/trainers");
      if (response.ok) {
        const data = await response.json();
        setTrainers(data);
      }
    } catch (error) {
      console.error("Помилка завантаження тренерів:", error);
    }
  };

  useEffect(() => {
    if (refreshKey !== undefined) {
      fetchTrainers();
    }
  }, [refreshKey]);

  const filteredTrainers = trainers.filter(
    (trainer) =>
      trainer.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trainer.specialization?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  return (
    <div className={styles.tableContainer}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Пошук за іменем або спеціалізацією..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ПІБ</th>
            <th>Спеціалізація</th>
            <th>Телефон</th>
            <th>Email</th>
            <th>Дата додавання</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {filteredTrainers.map((trainer) => (
            <tr key={trainer.id}>
              <td>
                <div>{trainer.fullName}</div>
              </td>
              <td>
                <div>{trainer.specialization}</div>
              </td>
              <td>
                <div>{trainer.phone || "-"}</div>
              </td>
              <td>
                <div>{trainer.email || "-"}</div>
              </td>
              <td>
                <div>{formatDate(trainer.createdAt)}</div>
              </td>
              <td>
                <div>
                  <Link
                    className={styles.detailsLink}
                    href={`/trainers/${trainer.id}`}
                  >
                    Деталі
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrainerList;
