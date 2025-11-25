import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./ClientsList.module.scss";
import { ClientListData } from "@/types/Client/Client";

interface ClientsListProps {
  refreshKey?: number;
}

const ClientsList = ({ refreshKey }: ClientsListProps) => {
  const [clients, setClients] = useState<ClientListData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchClients = async () => {
    try {
      const response = await fetch("/api/clients");
      if (response.ok) {
        const data = await response.json();
        setClients(data);
      }
    } catch (error) {
      console.error("Помилка завантаження клієнтів:", error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  useEffect(() => {
    if (refreshKey !== undefined) {
      fetchClients();
    }
  }, [refreshKey]);

  const filteredClients = clients.filter((client) =>
    client.fullName?.toLowerCase().includes(searchQuery.toLowerCase())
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

  const isMembershipActive = (
    membership: ClientListData["membership"]
  ): boolean => {
    if (!membership) return false;

    const endDate = new Date(membership.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    return membership.isActive && endDate >= today;
  };

  return (
    <div className={styles.tableContainer}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Пошук за іменем..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ПІБ</th>
            <th>Вік</th>
            <th>Телефон</th>
            <th>Статус абонемента</th>
            <th>Термін дії абонемента</th>
            <th>Кількість відвідувань</th>
            <th>Дата останнього відвідування</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {filteredClients.map((client) => (
            <tr key={client.id}>
              <td>
                <div>{client.fullName}</div>
              </td>
              <td>
                <div>{client.age}</div>
              </td>
              <td>
                <div>{client.phone}</div>
              </td>
              <td>
                {isMembershipActive(client.membership) ? (
                  <span>Активний</span>
                ) : (
                  <span>Неактивний</span>
                )}
              </td>
              <td>
                <div>
                  {client.membership
                    ? `${formatDate(
                        client.membership.startDate
                      )} - ${formatDate(client.membership.endDate)}`
                    : "-"}
                </div>
              </td>
              <td>
                <div>{client.visitCount}</div>
              </td>
              <td>
                <div>{formatDate(client.lastVisitDate)}</div>
              </td>
              <td>
                <div>
                  <Link
                    className={styles.detailsLink}
                    href={`/clients/${client.id}`}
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

export default ClientsList;
