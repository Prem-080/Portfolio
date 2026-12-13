import { useEffect, useState } from "react";
import { fetchCodolioStats } from "../services/codolio";

const REFRESH_INTERVAL = 5 * 60 * 1000;

export default function useCodolioStats(username) {
  const [snapshot, setSnapshot] = useState(null);

  useEffect(() => {
    let disposed = false;
    let request;
    let inFlight = false;

    async function refresh() {
      if (document.hidden || inFlight) return;
      inFlight = true;
      request = new AbortController();
      const timeout = setTimeout(() => request.abort(), 10000);
      try {
        const values = await fetchCodolioStats(username, request.signal);
        if (!disposed) setSnapshot({ username, values, fetchedAt: new Date().toISOString() });
      } catch {
        // Keep the last successful values (or the JSON snapshot) on failure.
      } finally {
        clearTimeout(timeout);
        inFlight = false;
      }
    }

    refresh();
    const interval = setInterval(refresh, REFRESH_INTERVAL);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      disposed = true;
      clearInterval(interval);
      request?.abort();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [username]);

  return snapshot?.username === username ? snapshot : null;
}
