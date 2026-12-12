import { useState, useCallback, useEffect } from "react";
import { fetchAPI } from "../APIs/fetchApi";
import { useAuth } from "../contexts/Auth";

export const useProfile = (userId) => {
  const { onUserAuthenticate, user } = useAuth();
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isOpen, setOpen] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [category, setCategory] = useState("grid");

  const handleCategories = (e) => setCategory(e);
  const handleCurrentUserId = (e) => setCurrentUserId(e);
  const handelClose = () => setOpen((prev) => !prev);

  const profileRequest = useCallback(async (signal) => {
    try {
      setError("");
      setLoading(true);
      const data = await fetchAPI({ url: `users/${userId}`, signal });
      onUserAuthenticate?.(data.payload);
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    profileRequest(controller.signal);
    return () => controller.abort();
  }, [profileRequest]);

  return {
    isLoading,
    error,
    isOpen,
    handelClose,
    refresh: () => profileRequest(),
    currentUserId,
    category,
    handleCategories,
    handleCurrentUserId,
  };
};
