import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../APIs/fetchApi";
import { loginValidation } from "../utils/validateFormForFetch";
import { useAuth } from "../contexts/Auth";

const INITAL_VALUES = { email: "", password: "" };

export const useLogin = () => {
  const { onUserAuthenticate } = useAuth();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState(INITAL_VALUES);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleInputChange(e) {
    const { id, value } = e.target;
    setFormValues((prev) => ({ ...prev, [id]: value }));
    if (error) {
      setError("");
      return;
    }
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    setError("");

    const onError = loginValidation(formValues);
    if (onError) {
      setError(onError);
      return;
    }

    onUserAuthenticate?.(null);

    navigate("/feeds");
    try {
      setLoading(true);

      const user = await fetchAPI({
        method: "POST",
        url: "login",
        body: formValues,
      });

      onUserAuthenticate(user.payload);
      navigation;
    } catch (error) {
      setError(error.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return { isLoading, handleFormSubmit, handleInputChange, error, formValues };
};
