import { useCreatePost } from "../../contexts/CreatePostContext";
import { buildPost } from "../../utils/buildPost";
import { fetchAPI } from "../../APIs/fetchApi";
import { useState } from "react";
import { useAuth } from "../../contexts/Auth";

export function useCreateFeedPost() {
  const { user } = useAuth();
  const { dispatch } = useCreatePost();
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setLoading] = useState(false);

  return async function createPostFeed(draft) {
    if (!draft.mediaItem?.length) return "Add at least one photo or a video.";
    const post = buildPost(draft);
    if (!user) {
      return "This recourse not available for non authorized users.";
    }
    dispatch({ type: "feedPost/added", payload: post });
    try {
      setError("");
      setMessage("");
      setLoading(true);

      const res = await fetchAPI({
        method: "POST",
        url: "add/post",
        body: post,
      });
      console.log(res);
      return res;
    } catch (error) {
      setError(error.message);
      console.log(error);
      return error.message;
    } finally {
      setLoading(false);
    }
    console.log(message, error, isLoading);
  };
}
