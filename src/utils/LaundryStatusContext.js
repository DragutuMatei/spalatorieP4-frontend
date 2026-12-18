import { createContext, useContext, useEffect, useState } from "react";
import AXIOS from "./Axios_config";
import { useSocket } from "./SocketContext";

const CACHE_KEY = "spalatorie-activa";
// Dacă backend-ul pornește greu, nu ținem site-ul blocat pe ecranul de încărcare
const MAX_WAIT_MS = 3000;

const LaundryStatusContext = createContext(null);

export const useLaundryStatus = () => useContext(LaundryStatusContext);

const isCachedInactive = () => {
  try {
    return localStorage.getItem(CACHE_KEY) === "false";
  } catch {
    return false;
  }
};

export const LaundryStatusProvider = ({ children }) => {
  const socket = useSocket();
  const [laundryActive, setLaundryActive] = useState(() => !isCachedInactive());
  const [statusLoading, setStatusLoading] = useState(() => !isCachedInactive());

  useEffect(() => {
    let cancelled = false;

    const applyStatus = (active) => {
      if (cancelled) return;
      setLaundryActive(active);
      setStatusLoading(false);
      try {
        localStorage.setItem(CACHE_KEY, String(active));
      } catch {
        // fără localStorage păstrăm doar starea din memorie
      }
    };

    const fetchStatus = async () => {
      try {
        const rasp = await AXIOS.get("/api/settings");
        if (rasp.data.success) {
          applyStatus(rasp.data.settings?.laundryActive !== false);
        }
      } catch (error) {
        console.error("Error loading laundry status:", error);
      } finally {
        if (!cancelled) setStatusLoading(false);
      }
    };

    const handleStatus = (data) => applyStatus(data?.laundryActive !== false);

    fetchStatus();
    const timer = setTimeout(() => setStatusLoading(false), MAX_WAIT_MS);
    // Eveniment separat de "settings", pentru că Home scoate toți listenerii de "settings"
    socket?.on("laundryStatus", handleStatus);
    socket?.io?.on("reconnect", fetchStatus);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      socket?.off("laundryStatus", handleStatus);
      socket?.io?.off("reconnect", fetchStatus);
    };
  }, [socket]);

  return (
    <LaundryStatusContext.Provider value={{ laundryActive, statusLoading }}>
      {children}
    </LaundryStatusContext.Provider>
  );
};
