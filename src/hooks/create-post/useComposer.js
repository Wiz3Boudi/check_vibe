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
      console.log('this is test ',form.fields)


  const [postType, setPostType] = useState("feed");
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [isToastOpen, setToast] = useState(false);

  const toggleToast = () => setToast((prev) => !prev);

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
      toggleToast();
      return;
    }
    const create = isStory ? createStory : createPostFeed;

    if (
      !form.fields.location.trim().length &&
      !form.fields.caption.trim().length &&
      !media.mediaItems.length
    ) {
      setSubmitError("Form cant not be empty!");
      return;
    }

    if (!media.mediaItems.length) {
      setSubmitError("please add a media.");
      return;
    }

    create({
      mediaItem: media.mediaItems,
      field: form.fields,
      tag: form.selectedTag,
    });
    if (error.trim()) {
      setSubmitError(error);
      return;
    }
    if (message.trim()) setSubmitSuccess(message);
    media.releaseMedia();
    if (!isLoading) {
      setTimeout(() => {
        navigate("/feeds", { replace: true });
      }, 2000);
    }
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
    submitSuccess,
    toggleToast,
    isToastOpen,
  };
}
