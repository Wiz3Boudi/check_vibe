import { fetchAPI } from "../fetchApi";
import { loginValidation } from "../../utils/validateFormForFetch";
import { useNavigate } from "react-router-dom";

export async function loginRequst(body) {
  //   const navigate = useNavigate();
  if (!body) return "Please fill out the form";

  const error = loginValidation(body);
  if (error) return error;

  try {
    return await fetchAPI({ method: "POST", url: "login", body });
    // return navigate("/feeds");
  } catch (error) {
    return error.message;
  }
}
