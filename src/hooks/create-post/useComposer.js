import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCreateFeedPost } from "../create-post/useCreateFeedPost";
import { useCreateStory } from "../create-post/useCreateStory";
import { useMediaUpload } from "../create-post/useMediaUpload";
import { usePostForm } from "../create-post/usePostForm";

// Everything the modal needs, so the component only renders.
export function useComposer() {
  const navigate = useNavigate();
  const location = useLocation();
  const [postType, setPostType] = useState("feed");
  const [submitError, setSubmitError] = useState("");

  const media = useMediaUpload();
  const form = usePostForm();
  const createFeedPost = useCreateFeedPost();
  const createStory = useCreateStory();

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
    // "default" means the modal was opened directly, with no page to go back to.
    if (location.key === "default") navigate("/feeds", { replace: true });
    else navigate(-1);
  }

  function publish() {
    const create = isStory ? createStory : createFeedPost;
    const error = create({
      mediaItems: media.mediaItems,
      fields: form.fields,
      tags: form.selectedTags,
    });
    if (error) return setSubmitError(error);

    media.releaseMedia();
    navigate("/feeds", { replace: true });
  }

  return {
    postType,
    isStory,
    changePostType,
    mediaItems: media.mediaItems,
    errorMessage: submitError || media.mediaError,
    addFiles,
    removeMedia,
    clearMediaError: media.clearMediaError,
    fields: form.fields,
    selectedTags: form.selectedTags,
    updateField,
    toggleTag: form.toggleTag,
    publish,
    close,
  };
}
