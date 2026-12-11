import { useState, useCallback, useEffect } from "react";
import { fetchAPI } from "../APIs/fetchApi";
export const useFeeds = () => {
  const [feeds, setFeeds] = useState([]); // [] instead of null, so .map is always safe
  const [isFetching, setFetching] = useState(true);
  const [fetchError, setFetchError] = useState(""); // camelCase: only components are capitalized

  const feedsRequest = useCallback(async (signal) => {
    try {
      setFetching(true);
      setFetchError("");
      const data = await fetchAPI({ url: "feeds", signal });
      setFeeds(data?.payload ?? []);
    } catch (error) {
      if (error.name === "AbortError") return;
      setFetchError(error?.message);
    } finally {
      if (!signal?.aborted) setFetching(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    feedsRequest(controller.signal);
    return () => controller.abort();
  }, [feedsRequest]);

  return { feeds, isFetching, fetchError, refresh: () => feedsRequest() };
};
