import { useAuthForm } from "./useAuthForm";
import { validateSignupForm } from "../utils/validateFormForFetch";

export const useSignup = () =>
  useAuthForm({
    url: "create-account",
    initialValues: { name: "", email: "", password: "" },
    validate: validateSignupForm,
    fallbackError: "Unable to create account. Please try again.",
  });
