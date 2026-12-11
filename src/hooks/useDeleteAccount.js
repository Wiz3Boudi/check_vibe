import { useState } from "react";
import { useAuth } from "../contexts/Auth";
import { fetchAPI } from "../APIs/fetchApi";
import { useNavigate } from "react-router-dom";

export const useDeleteAccount = () => {
  const { onUserAuthenticate } = useAuth();
  const [deleteUserMessageError, setDeleteUserMessageError] = useState("");
  const [isDeletingUser, setDeletingUser] = useState(false);
  const [deleteUserSuccessMessage, setDeleteUserSuccessMessage] = useState("");
  const navigate = useNavigate();

  async function deleteUser() {
    setDeleteUserMessageError("");
    setDeleteUserSuccessMessage("");

    try {
      setDeletingUser(true);
      const payload = await fetchAPI({
        method: "DELETE",
        url: "delete-user",
        credentials: "include",
      });
      setDeleteUserSuccessMessage(payload.message);
      onUserAuthenticate?.(null);
      localStorage.removeItem("id");
      navigate("/sing-up", { replace: true });
    } catch (error) {
      setDeleteUserMessageError(error.message);
    } finally {
      setDeletingUser(false);
    }
  }

  return {
    deleteUser,
    deleteUserSuccessMessage,
    deleteUserMessageError,
    isDeletingUser,
  };
};
