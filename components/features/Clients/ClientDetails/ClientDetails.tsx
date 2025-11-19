import { forwardRef, useImperativeHandle } from "react";
import styles from "./ClientDetails.module.scss";
import { useClientDetails } from "./useClientDetails";

interface ClientDetailsDataType {
  clientId: string;
}

export interface ClientDetailsRef {
  refetch: () => void;
}

const ClientDetails = forwardRef<ClientDetailsRef, ClientDetailsDataType>(
  ({ clientId }, ref) => {
    const {
      clientData,
      loading,
      error,
      formatDate,
      membershipStatus,
      daysRemaining,
      refetch,
    } = useClientDetails(clientId);

    useImperativeHandle(ref, () => ({
      refetch,
    }));

    if (loading) {
      return <div className={styles.loading}>Завантаження...</div>;
    }

    if (error || !clientData) {
      return (
        <div>
          {error && <div className={styles.error}>{error}</div>}
          {!clientData && !error && (
            <div className={styles.error}>Клієнт не знайдено</div>
          )}
        </div>
      );
    }
    return (
      <>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Інформація про клієнта</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>ПІБ:</span>
              <span className={styles.infoValue}>
                {clientData.client.fullName}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Вік:</span>
              <span className={styles.infoValue}>{clientData.client.age}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Телефон:</span>
              <span className={styles.infoValue}>
                {clientData.client.phone}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Дата реєстрації:</span>
              <span className={styles.infoValue}>
                {formatDate(clientData.client.createdAt)}
              </span>
            </div>
          </div>
        </div>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Поточний абонемент</h2>
          {clientData.membership && clientData.tariffPlan ? (
            <div className={styles.membershipCard}>
              <div className={styles.membershipInfo}>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>
                    Назва тарифного плану:
                  </span>
                  <span className={styles.infoValue}>
                    {clientData.tariffPlan.name}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Дата початку:</span>
                  <span className={styles.infoValue}>
                    {formatDate(clientData.membership.startDate)}
                  </span>
                </div>
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Дата закінчення:</span>
                  <span className={styles.infoValue}>
                    {formatDate(clientData.membership.endDate)}
                  </span>
                </div>
                {daysRemaining !== null && (
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Днів залишилось:</span>
                    <span
                      className={`${styles.infoValue} ${
                        daysRemaining <= 7 ? styles.warning : ""
                      }`}
                    >
                      {daysRemaining > 0
                        ? daysRemaining
                        : daysRemaining === 0
                        ? "0 (сьогодні)"
                        : `Закінчився ${Math.abs(daysRemaining)} днів тому`}
                    </span>
                  </div>
                )}
                <div className={styles.infoItem}>
                  <span className={styles.infoLabel}>Статус:</span>
                  <span
                    className={`${styles.statusBadge} ${
                      styles[membershipStatus.status]
                    }`}
                  >
                    {membershipStatus.text}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.noMembership}>
              <p>У клієнта немає активного абонемента</p>
            </div>
          )}
        </div>
      </>
    );
  }
);

ClientDetails.displayName = "ClientDetails";

export default ClientDetails;
