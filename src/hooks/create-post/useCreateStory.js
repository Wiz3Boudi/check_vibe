import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCreatePost } from "../../contexts/CreatePostContext";
import { buildPost } from "../../utils/buildPost";
import { useAuth } from "../../contexts/Auth";
import { useRef } from "react";

const STORY_LIFETIME_MS = 24 * 60 * 60 * 1000;

export function useCreateStory() {
  const { dispatch } = useCreatePost();
  const { user } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const controllerRef = useRef(null);

  const [isPostingStory, setPostingStory] = useState(false);
  const [stroyError, setStoryError] = useState("");
  const [StoryMessage, setStoryMessage] = useState("");

  const stroyClearStates = () => {
    setStoryError("");
    setStoryMessage("");
  };

  async function createStory(draft) {
    console.log(draft);
    if (!draft.fields?.length && !draft.mediaItem?.length) {
      setStoryError("Can't post an empty form!.");
      return;
    }
    if (!draft.mediaItem?.length) {
      setError("Add at least one photo or a video.");
      return;
    }

    if (!user) {
      setError("This recourse not available for non authorized users.");
      return;
    }

    const post = buildPost(draft);
    post.expiresAt = Number(post.createdAt) + Number(STORY_LIFETIME_MS);

    dispatch({ type: "story/added", payload: post });

    const formData = new FormData();
    formData.append("caption", draft.fields?.caption || "");
    formData.append("location", draft.fields?.location || "");
    formData.append("expiresAt", post.expiresAt);
    draft.mediaItem?.forEach((item) => formData.append("files", item.file));

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStoryError("");
    setStoryMessage("");

    try {
      setPostingStory(true);

      const response = await fetch("http://localhost:3000/add/story", {
        method: "POST",
        credentials: "include",
        body: formData,
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || "Failed to post , try again.");
      }
      setStoryError(data.message);
      console.log(data);
      setTimeout(() => {
        navigate(location.key === "default" ? "/feeds" : -1);
      }, 2000);
    } catch (error) {
      if (error.name === "abortError") return;
      setStoryError(error.message);
    } finally {
      setPostingStory(false);
    }
  }

  return {
    createStory,
    StoryMessage,
    stroyError,
    isPostingStory,
    stroyClearStates,
  };
}
