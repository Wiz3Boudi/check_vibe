import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../APIs/fetchApi.js";
import { loginValidation } from "../utils/validateFormForFetch.js";
import { useAuth } from "../contexts/Auth.jsx";

const INITIAL_VALUES = {
  name: "",
  email: "",
  password: "",
};

export const useCreateAccount = () => {
  const { onUserAuthenticate } = useAuth();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [fetchingError, setFetchingError] = useState("");
  const [isLoading, setLoading] = useState(false);

  function handleInputChange(e) {
    const { value, id } = e.target;
    setFormValues((prev) => ({ ...prev, [id]: value }));

    if (fetchingError) {
      setFetchingError("");
    }
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    setFetchingError("");

    const error = loginValidation(formValues);
    if (error) return setFetchingError(error);

    try {
      setLoading(true);

      const user = await fetchAPI({
        method: "POST",
        url: "create-account",
        body: formValues,
        credentials: "include",
      });

      onUserAuthenticate?.(user?.payload);
      localStorage.setItem("id", JSON.stringify(user.payload.id));
      navigate("/feeds", { replace: true });
    } catch (error) {
      const message =
        error.message || "Unable to create account. Please try again.";
      setFetchingError(message);
    } finally {
      setLoading(false);
    }
  }

  return {
    handleFormSubmit,
    handleInputChange,
    isLoading,
    formValues,
    error: fetchingError,
  };
};
