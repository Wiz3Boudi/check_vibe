import { useState, useRef, useEffect, useCallback } from "react";
import { fetchAPI } from "../APIs/fetchApi";
import { useProfile } from "./useProfile";
import { useAuth } from "../contexts/Auth";

export const useEditProfile = (profile, handleClose) => {
  const { user, onUserAuthenticate } = useAuth();
  const { refresh } = useProfile(profile?.id);

  const { copyOfNewUser, setCopyOfNewUser } = useState(user);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setCopyOfNewUser((prev) => ({ ...prev, [id]: value }));
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const submit = useCallback(async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const body = {
      name: copyOfNewUser.name.trim(),
      username: copyOfNewUser.username.trim(),
      bio: copyOfNewUser.bio.trim(),
    };
    if (!body.name || !body.username) {
      setErrorMessage("Name and username are required.");
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setSubmitting(true);
      setErrorMessage("");
      const data = await fetchAPI({
        method: "PATCH",
        url: `edit/profile`,
        body,
        signal: controller.signal,
      });
      onUserAuthenticate?.(data.payload);
      handleClose();
    } catch (error) {
      if (error.name === "AbortError") return;
      setErrorMessage(error.message);
      console.log(error);
    } finally {
      if (!controller.signal.aborted) setSubmitting(false);
    }
  }, []);

  return {
    form: {
      username: copyOfNewUser?.name,
      name: copyOfNewUser?.name,
      bio: copyOfNewUser?.bio,
    },
    handleInputChange,
    submit,
    errorMessage,
    isSubmitting,
  };
};
