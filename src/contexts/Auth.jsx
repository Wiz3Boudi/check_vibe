import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { fetchAPI } from "../APIs/fetchApi";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isAuthenticating, setAuthenticating] = useState(true);
  const [authError, setAuthError] = useState("");

  const onUserAuthenticate = (nextUser) => setUser(nextUser);

  const handleAuthentication = useCallback(async (signal) => {
    try {
      setAuthenticating(true);
      setAuthError("");
      const data = await fetchAPI({ url: "me", signal });
      onUserAuthenticate(data.payload);
    } catch (error) {
      if (error.name === "AbortError") return;
      onUserAuthenticate(null);
      if (error.status !== 401 && error.status !== 403) {
        setAuthError(error.message || "Could't  verify you session.");
      }
    } finally {
      if (!signal.abort) setAuthenticating(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    handleAuthentication(controller.signal);
    return () => controller.abort();
  }, [handleAuthentication]);

  const logout = useCallback(async () => {
    try {
      await fetchAPI({ url: "logout", method: "POST" });
      // navigate("/login", { replace: true });
    } catch (error) {
      setAuthError(error.message || "Logout failed. Please try again.");
      return;
    }
    onUserAuthenticate(null);
  }, []);

  const values = useMemo(
    () => ({
      user,
      isAuthenticating,
      authError,
      onUserAuthenticate,
      logout,
      retryAuth: () => handleAuthentication(),
    }),
    [user, handleAuthentication, authError, isAuthenticating, logout],
  );

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
