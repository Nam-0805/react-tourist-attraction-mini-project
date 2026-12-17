import { useEffect, useState } from "react";
import { searchTrips } from "../api/tripApi";

/**
 * Fetches trips matching `keywords` whenever it changes.
 * An outdated request is aborted so its result never overwrites a newer one.
 */
export function useTrips(keywords) {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTrips() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await searchTrips(keywords, controller.signal);
        setTrips(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err);
        setTrips([]);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadTrips();
    return () => controller.abort();
  }, [keywords]);

  return { trips, isLoading, error };
}
