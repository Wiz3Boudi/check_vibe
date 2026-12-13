import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../APIs/fetchApi";
import { useAuth } from "../contexts/Auth";

export function useAuthForm({ url, initialValues, validate, fallbackError }) {
  const { onUserAuthenticate, user } = useAuth();
  console.log(user);
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(initialValues);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFormInput(e) {
    const { id, value } = e.target;
    setFormValues((prev) => ({ ...prev, [id]: value }));
    if (error) setError("");
  }

  async function handelFormSubmit(e) {
    e.preventDefault();

    const validationError = validate?.(formValues);
    if (validationError) return setError(validationError);

    try {
      setLoading(true);
      setError("");
      const data = await fetchAPI({ url, method: "POST", body: formValues });
      onUserAuthenticate?.(data.payload);
      navigate("/feeds", { replace: true });
    } catch (error) {
      setError(error.message || fallbackError);
    } finally {
      setLoading(false);
    }
  }
  return { formValues, isLoading, error, handleFormInput, handelFormSubmit };
}
