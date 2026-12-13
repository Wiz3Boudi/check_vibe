import { useState, useRef, useEffect } from "react";
import { fetchAPI } from "../APIs/fetchApi";

export const useEditProfile = (profile, { onSave, onClose }) => {
  const [form, setForm] = useState({
    name: profile.name ?? "",
    username: profile.username ?? "",
    bio: profile.bio ?? "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const body = {
      name: form.name.trim(),
      username: form.username.trim(),
      bio: form.bio.trim(),
    };

    if (!body.name || !body.username) {
      return setError("Name and username are required.");
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      setSubmitting(true);
      setError("");
      const data = await fetchAPI({
        method: "PATCH",
        url: "edit/profile",
        body,
        signal: controller.signal,
      });
      onSave?.(data.payload);
      onClose?.();
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message);
    } finally {
      if (!controller.signal.aborted) setSubmitting(false);
    }
  };

  return {
    form,
    handleInputChange,
    handleSubmit,
    error,
    isSubmitting,
  };
};
