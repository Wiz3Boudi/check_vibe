import { useAuthForm } from "./useAuthForm";
import { loginValidation } from "../utils/validateFormForFetch";

export const useLogin = () =>
  useAuthForm({
    url: "login",
    initialValues: { email: "", password: "" },
    validate: loginValidation,
    fallbackError: "Unable to login. Please try again.",
  });
