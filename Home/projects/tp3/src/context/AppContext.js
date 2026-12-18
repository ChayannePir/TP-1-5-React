import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, { isAxiosError } from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";
const STORAGE_KEY = "favoris";
const AppContext = createContext(null);

async function requestUsers() {
  return axios.get(API_URL);
}

function getRequestError(err) {
  if (isAxiosError(err)) {
    return `Erreur réseau (${err.message})`;
  }
  return "Impossible de charger les utilisateurs.";
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async (isRefresh = false) => {
    await Promise.resolve();

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError(null);
    try {
      const response = await requestUsers();
      setUsers(response.data);
    } catch (err) {
      setError(getRequestError(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadInitialUsers = async () => {
      try {
        const response = await requestUsers();
        if (active) {
          setUsers(response.data);
        }
      } catch (err) {
        if (active) {
          setError(getRequestError(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadInitialUsers();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw !== null) {
          const parsed = JSON.parse(raw);
          setFavorites(
            Array.isArray(parsed)
              ? parsed.filter((id) => Number.isInteger(id))
              : [],
          );
        }
      } catch (err) {
        console.error("Erreur chargement favoris AsyncStorage:", err);
      } finally {
        setFavoritesLoaded(true);
      }
    };

    loadFavorites();
  }, []);

  useEffect(() => {
    if (!favoritesLoaded) {
      return;
    }

    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      } catch (err) {
        console.error("Erreur sauvegarde favoris AsyncStorage:", err);
      }
    };

    saveFavorites();
  }, [favorites, favoritesLoaded]);

  const toggleFavorite = useCallback((id) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        users,
        favorites,
        toggleFavorite,
        loading,
        refreshing,
        error,
        fetchUsers,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp doit être utilisé à l’intérieur de AppProvider");
  }
  return context;
}
