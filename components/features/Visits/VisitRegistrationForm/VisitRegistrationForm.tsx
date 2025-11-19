"use client";

import { format } from "date-fns";
import Button from "@/components/ui/Button/Button";
import styles from "./VisitRegistrationForm.module.scss";
import { useVisitRegistrationForm } from "./useVisitRegistrationForm";
import { Client } from "@/types/Client/Client";
import InputField from "@/components/ui/InputField/InputField";

interface VisitRegistrationFormProps {
  onVisitRegistered?: () => void;
}

const VisitRegistrationForm = ({
  onVisitRegistered,
}: VisitRegistrationFormProps) => {
  const {
    searchQuery,
    searchResults,
    selectedClient,
    loading,
    searching,
    error,
    handleSearchChange,
    handleSelectClient,
    handleRegisterVisit,
    checkMembershipStatus,
  } = useVisitRegistrationForm({ onVisitRegistered });

  console.log(searchResults);
  return (
    <div className={styles.formContainer}>
      <h2 className={styles.title}>Реєстрація відвідування</h2>

      <div className={styles.searchSection}>
        <label className={styles.label}>Пошук клієнта (ПІБ або телефон)</label>
        <InputField
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Введіть ПІБ або телефон..."
        />

        {searching && <div className={styles.loading}>Пошук...</div>}

        {searchResults.length > 0 && !selectedClient && (
          <div className={styles.searchResults}>
            {searchResults.map((client) => {
              const membershipStatus = checkMembershipStatus(client);
              return (
                <div
                  key={client.id}
                  className={styles.searchResultItem}
                  onClick={() => handleSelectClient(client)}
                >
                  <div className={styles.clientInfo}>
                    <div className={styles.clientName}>{client.fullName}</div>
                    <div className={styles.clientPhone}>{client.phone}</div>
                  </div>
                  <div
                    className={`${styles.membershipBadge} ${
                      styles[membershipStatus.status]
                    }`}
                  >
                    {membershipStatus.text}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedClient && (
        <div className={styles.selectedClient}>
          <h3 className={styles.selectedTitle}>Обраний клієнт:</h3>
          <div className={styles.selectedInfo}>
            <div>
              <strong>{selectedClient.fullName}</strong>
            </div>
            <div>{selectedClient.phone}</div>
            {selectedClient.membership && (
              <div className={styles.membershipInfo}>
                <div>
                  Абонемент: {selectedClient.tariffPlan?.name || "Невідомо"}
                </div>
                <div>
                  Дійсний до:{" "}
                  {format(
                    new Date(selectedClient.membership.endDate),
                    "dd.MM.yyyy"
                  )}
                </div>
                <div
                  className={`${styles.membershipStatus} ${
                    styles[checkMembershipStatus(selectedClient).status]
                  }`}
                >
                  {checkMembershipStatus(selectedClient).text}
                </div>
              </div>
            )}
            {!selectedClient.membership && (
              <div className={styles.warning}>
                У клієнта немає активного абонемента
              </div>
            )}
          </div>
        </div>
      )}

      {error && <div className={styles.error}>{error}</div>}

      <Button
        onClick={handleRegisterVisit}
        disabled={
          !selectedClient ||
          loading ||
          checkMembershipStatus(selectedClient)?.status === "no_membership"
        }
        variant="primary"
      >
        {loading ? "Реєстрація..." : "Зареєструвати відвідування"}
      </Button>
    </div>
  );
};

export default VisitRegistrationForm;
