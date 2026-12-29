import { useState } from "react";
import { useAuth } from "../contexts/Auth";
import { fetchAPI } from "../APIs/fetchApi";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
  const navigate = useNavigate();
  const { onUserAuthenticate } = useAuth();

  const [error, setError] = useState("");
  const [isClearing, setIsClearing] = useState(false);
  const [message, setMessage] = useState("");

  async function clear() {
    try {
      setIsClearing(true);
      setError("");
      setMessage("");

      const payload = await fetchAPI({
        url: "logout",
        credentials: "include",
        method: "POST",
      });

      setMessage(payload?.message || "Logged out successfully.");
      onUserAuthenticate?.(null);
      localStorage.removeItem("id");
      // navigate("/same", { replace: true });
    } catch (err) {
      setError(err?.message || "Unable to clear session. Please try again.");
    } finally {
      setIsClearing(false);
    }
  }

  return { error, isClearing, message, clear };
};
