import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../APIs/fetchApi.js";
import { loginValidation } from "../utils/validateFormForFetch.js";
import { useAuth } from "../contexts/Auth.jsx";

const INITAL_VALUES = {
  name: "",
  email: "",
  password: "",
};

export const useCreateAccount = () => {
  const { onUserAuthenticate } = useAuth();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(INITAL_VALUES);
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
    onUserAuthenticate?.(null);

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

      onUserAuthenticate(user.payload);
      navigate("/feeds", { replace: true });
    } catch (error) {
      setFetchingError(
        error.message || "Unable to create account. Please try again.",
      );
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
