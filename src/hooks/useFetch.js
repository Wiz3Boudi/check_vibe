import { useState, useCallback, useRef, useEffect } from "react";
import { fetchAPI } from "../APIs/fetchApi";

export function useFetch(url, { enabled = true } = {}) {
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(enabled);
  const [error, setError] = useState("");
  const controllerRef = useRef(null);

  const refresh = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setLoading(true);
      setError("");
      const res = await fetchAPI({ url, signal: controller.signal });
      setData(res.payload);
    } catch (error) {
      if (error.name === "AbortError") return;
      setError(error.message);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    if (!enabled) return;
    refresh();
    return () => controllerRef.current?.abort();
  }, [enabled, refresh]);

  return { data, handleData: setData, isLoading, error, refresh };
}
