import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { usePostForm } from "./usePostForm";
import { useCreateStory } from "./useCreateStory";
import { useCreateFeedPost } from "./useCreateFeedPost";
import { useMediaUpload } from "./useMediaUpload";

export function useComposer() {
  // console.clear();
  const navigate = useNavigate();
  const location = useLocation();

  const media = useMediaUpload();
  const form = usePostForm();
  const createFeedPost = useCreateFeedPost();
  const createStory = useCreateStory();

  const [postType, setPostType] = useState("feed");
  const [submitError, setSubmitError] = useState("");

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
    const create = isStory ? createStory : createFeedPost;

    const error = create({
      mediaItem: media.mediaItems,
      field: form.fields,
      tag: form.selectedTag,
    });

    if (error) return setSubmitError(error);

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
  };
}
