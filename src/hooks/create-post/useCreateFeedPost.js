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
    console.log('this is draft', draft)

    if (!draft.mediaItem?.length)
      return setError("Add at least one photo or a video.");

    const post = buildPost(draft);

    if (!user) {
      setError("This recourse not available for non authorized users.");
      return;
    }

    const formData = new FormData();

    formData.append('caption', draft.fields?.caption ?? '');
    formData.append('location', draft.fields?.location ?? '');
    draft.mediaItem?.forEach((item) => formData.append('files', item.file));
    draft.tag?.forEach((tag) => formData.append('tags', tag));

    dispatch({ type: "feedPost/added", payload: post });

    console.log(post)
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setError("");
      setMessage("");
      setLoading(true);

      const res = await fetch("http://localhost:3000/add/post",{
        method: "POST",
        body: formData,
        signal: controller.signal,
        credentials: 'include'
      });

      const data = await res.json().catch(()=> ({}));

      if(!res.ok) throw new Error(data.message || 'Failed to post , try again.')

      console.log(data);
      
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
