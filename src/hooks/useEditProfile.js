import { useState, useRef, useEffect, use } from "react";
import { fetchAPI } from "../APIs/fetchApi";

export const useEditProfile = (profile, { onSave, onClose }) => {
  const [form, setForm] = useState({
    name: profile.name ?? "",
    username: profile.username ?? "",
    bio: profile.bio ?? "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null)
  const [USM, setUSM] = useState('')
  const [UEM, setUEM] = useState('')
  const [isUploading, setUploading] = useState(false)
  const [error, setError] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    if (error) setError("");
  };
  const handleImageUlr = (file)=> {
    const url = URL.createObjectURL(file)
    setImageUrl(url)
  }

  const handleProfileImage = (file) =>{
    setProfileImage(file.target.files[0])
    handleImageUlr(file.target.files[0])
    if(UEM) setUEM('');
    if(USM) setUSM('')
  }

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

  const submitProfileImage = async (e) => {
  e.preventDefault();
  setUSM('');
  setUEM('');

  if (!profileImage) return setUEM('Please upload a picture');

  controllerRef.current?.abort(); 
  const controller = new AbortController();
  controllerRef.current = controller;

  const formData = new FormData();
  formData.append('file', profileImage);

  try {
    setUploading(true);

    const res = await fetch('http://localhost:3000/add/profile-picture', {
      method: 'PATCH',
      body: formData,
      credentials: 'include',
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) throw new Error(data.message || `Upload failed (${res.status})`);

    setUSM(data.message);
    setProfileImage(null);
    setImageUrl(null)
    onSave?.(data.payload);
  } catch (error) {
    if (error.name !== 'AbortError') setUEM(error.message);
  } finally {
    if (controllerRef.current === controller) setUploading(false);
  }
};

  return {
    form,
    handleInputChange,
    handleSubmit,
    error,
    isSubmitting,
    submitProfileImage,
    isUploading,
    USM,
    UEM,
    handleProfileImage,
    imageUrl
  };
};
