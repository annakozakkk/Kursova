import { useState, useEffect, useCallback } from "react";

import { Client } from "@/types/Client/Client";

interface UseVisitRegistrationFormProps {
  onVisitRegistered?: () => void;
}

export const useVisitRegistrationForm = ({
  onVisitRegistered,
}: UseVisitRegistrationFormProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  // Debounced search
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    const timeoutId = setTimeout(async () => {
      setSearching(true);
      try {
        const response = await fetch(
          `/api/clients/search?q=${encodeURIComponent(searchQuery)}`
        );
        if (response.ok) {
          const data = await response.json();
          setSearchResults(data);
        }
      } catch (error) {
        console.error("Помилка пошуку:", error);
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSelectClient = useCallback((client: Client) => {
    setSelectedClient(client);
    setSearchQuery(client.fullName);
    setSearchResults([]);
  }, []);

  const handleRegisterVisit = useCallback(async () => {
    if (!selectedClient) {
      setError("Виберіть клієнта");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/visits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientId: selectedClient.id,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.error || "Помилка реєстрації відвідування");
        setLoading(false);
        return;
      }

      setSelectedClient(null);
      setSearchQuery("");
      setSearchResults([]);

      if (onVisitRegistered) {
        onVisitRegistered();
      }
    } catch (error) {
      console.error("Помилка:", error);
      setError("Помилка підключення до сервера");
    } finally {
      setLoading(false);
    }
  }, [selectedClient, onVisitRegistered]);

  const checkMembershipStatus = useCallback((client: Client) => {
    if (!client.membership) {
      return { status: "no_membership", text: "Немає абонемента" };
    }

    const endDate = new Date(client.membership.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    if (endDate < today) {
      return { status: "expired", text: "Абонемент закінчився" };
    }

    return { status: "active", text: "Активний абонемент" };
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setSelectedClient(null);
  }, []);

  return {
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
  };
};

export type { Client };
