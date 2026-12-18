import React, { createContext, useContext, useMemo, useState } from "react";

const INITIAL_CLIENTS = [
  {
    id: "1",
    name: "Camille Laurent",
    company: "TechSolutions France",
    email: "camille@techsolutions.fr",
    phone: "+33 6 12 34 56 78",
    status: "Actif",
    revenue: "12 500 €",
    notes: "Contrat annuel renouvelé. Intéressée par le module mobile.",
  },
  {
    id: "2",
    name: "Lucas Moreau",
    company: "LogiExpress",
    email: "l.moreau@logiexpress.com",
    phone: "+33 6 98 76 54 32",
    status: "Prospect",
    revenue: "4 800 €",
    notes: "Devis envoyé mardi dernier. Relance prévue vendredi.",
  },
  {
    id: "3",
    name: "Élodie Bernard",
    company: "Studio Créatif",
    email: "elodie@studiocreatif.io",
    phone: "+33 7 45 67 89 10",
    status: "Actif",
    revenue: "8 200 €",
    notes: "Paiements réguliers. Besoin d’une refonte UI en Q2.",
  },
];

const CRMContext = createContext(null);

export function CRMProvider({ children }) {
  const [user, setUser] = useState(null);
  const [clients, setClients] = useState(INITIAL_CLIENTS);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);
  const addClient = (client) =>
    setClients((previous) => [client, ...previous]);
  const deleteClient = (id) =>
    setClients((previous) => previous.filter((client) => client.id !== id));

  const value = useMemo(
    () => ({ user, clients, login, logout, addClient, deleteClient }),
    [user, clients],
  );

  return <CRMContext.Provider value={value}>{children}</CRMContext.Provider>;
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error("useCRM doit être utilisé dans CRMProvider.");
  }
  return context;
}
