"use client";

import { format } from "date-fns";
import { uk } from "date-fns/locale";
import styles from "./TodayVisitsList.module.scss";
import { Visit } from "@/types/Visits/Visits";
import { useVisitRegistrationForm } from "../VisitRegistrationForm/useVisitRegistrationForm";

interface TodayVisitsListProps {
  visits: Visit[];
}

const TodayVisitsList = ({ visits }: TodayVisitsListProps) => {
  const { checkMembershipStatus } = useVisitRegistrationForm({
    onVisitRegistered: () => {},
  });

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, "HH:mm", { locale: uk });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Сьогоднішні відвідування</h2>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Час</th>
              <th>Клієнт</th>
              <th>Телефон</th>
              <th>Статус абонемента</th>
            </tr>
          </thead>
          <tbody>
            {visits.map((visit) => {
              const membershipStatus = checkMembershipStatus({
                id: visit.client.id,
                fullName: visit.client.fullName,
                phone: visit.client.phone,
                membership: visit.membership,
                tariffPlan: visit.tariffPlan,
              });
              return (
                <tr key={visit.id}>
                  <td>{formatTime(visit.visitDate)}</td>
                  <td>
                    <div className={styles.clientName}>
                      {visit.client.fullName}
                    </div>
                  </td>
                  <td>
                    <div className={styles.clientPhone}>
                      {visit.client.phone}
                    </div>
                  </td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${
                        styles[membershipStatus.status]
                      }`}
                    >
                      {membershipStatus.text}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodayVisitsList;
