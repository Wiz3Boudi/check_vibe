import { useState, useCallback, useEffect } from "react";
import { fetchAPI } from "../APIs/fetchApi";

export const useFeeds = () => {
  const [feeds, setFeeds] = useState(null);
  const [isFetching, setFetching] = useState(true);
  const [FetchError, setFetchError] = useState("");

  const feedsRequest = useCallback(async (signal) => {
    try {
      setFetching(true);
      setFetchError("");
      const data = await fetchAPI({
        url: "feeds",
        signal,
        credentials: "include",
      });
      setFeeds(data?.payload);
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

  return { feeds, isFetching, FetchError, refresh: () => feedsRequest() };
};
