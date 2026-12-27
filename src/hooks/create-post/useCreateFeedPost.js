import { useLocation, useNavigate } from "react-router-dom";
import { useCreatePost } from "../../contexts/CreatePostContext";
import { buildPost } from "../../utils/buildPost";
import { fetchAPI } from "../../APIs/fetchApi";
import { useRef, useState } from "react";
import { useAuth } from "../../contexts/Auth";

export function useCreateFeedPost() {
  const { user } = useAuth();
  const { dispatch } = useCreatePost();

  const navigate = useNavigate();
  const location = useLocation();
  const controllerRef = useRef(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setLoading] = useState(false);

  async function createPostFeed(draft) {
    // console.log('this is draft', draft)
    if (!draft.mediaItem?.length)
      return setError("Add at least one photo or a video.");
    const post = buildPost(draft);
    if (!user) {
      setError("This recourse not available for non authorized users.");
      return;
    }

    dispatch({ type: "feedPost/added", payload: post });

    console.log(post)
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setError("");
      setMessage("");
      setLoading(true);

      const res = await fetchAPI({
        method: "POST",
        url: "add/post",
        body: post,
        signal: controller.signal,
      });

      console.log(res);
      setMessage(res.message);
      return setTimeout(() => {
        navigate(location.key === "default" ? "/feeds" : -1);
      }, 1000);
    } catch (error) {
      if (error.name === "AbortError") return;
      setError(error.message);
      console.log("this is error from useCreateFeedPost", error);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  return { error, message, isLoading, createPostFeed };
}
