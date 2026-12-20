import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { usePostForm } from "./usePostForm";
import { useCreateStory } from "./useCreateStory";
import { useCreateFeedPost } from "./useCreateFeedPost";
import { useMediaUpload } from "./useMediaUpload";
import { useAuth } from "../../contexts/Auth";

export function useComposer() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const media = useMediaUpload();
  const form = usePostForm();
  const { createPostFeed, isLoading, error, message } = useCreateFeedPost();
  const createStory = useCreateStory();

  const [postType, setPostType] = useState("feed");
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const isStory = postType === "story";

  function changePostType(type) {
    setPostType(type);
    setSubmitError("");
  }

  function addFiles(files) {
    setSubmitError("");
    media.addFiles(files);
  }

  function removeMedia(id) {
    setSubmitError("");
    media.removeMedia(id);
  }

  function updateField(event) {
    setSubmitError("");
    form.updateField(event);
  }

  function close() {
    if (location.key === "default") navigate("/feeds", { replace: true });
    else navigate(-1);
  }

  function publish() {
    if (!user) {
      return navigate("/login", { replace: true });
    }
    const create = isStory ? createStory : createPostFeed;

    create({
      mediaItem: media.mediaItems,
      field: form.fields,
      tag: form.selectedTag,
    });
    if (error) return setSubmitError(error);
    if (message) setSubmitSuccess(message);
    media.releaseMedia();
    navigate("/feeds", { replace: true });
  }

  return {
    postType,
    isStory,
    changePostType,
    mediaItem: media.mediaItems,
    errorMessage: submitError || media.mediaError,
    addFiles,
    removeMedia,
    clearMediaError: media.clearMediaError,
    fields: form.fields,
    selectedTag: form.selectedTag,
    updateField,
    toggleTag: form.toggleTag,
    publish,
    close,
    isLoading,
  };
}
