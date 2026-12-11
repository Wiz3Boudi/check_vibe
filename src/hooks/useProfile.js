import { useState, useCallback, useEffect } from "react";
import { fetchAPI } from "../APIs/fetchApi";

export const useProfile = (userId) => {
  const [profile, setProfile] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const profileRequest = useCallback(
    async (signal) => {
      try {
        setError("");
        setLoading(true);
        const data = await fetchAPI({ url: `users/${userId}`, signal });
        setProfile(data?.payload);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [userId],
  );

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    profileRequest(controller.signal);
    return () => controller.abort();
  }, [profileRequest]);

  return {
    profile,
    setProfile,
    isLoading,
    error,
    refresh: () => profileRequest(),
  };
};
