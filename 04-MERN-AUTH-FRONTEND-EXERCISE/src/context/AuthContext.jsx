
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { useNavigate } from "react-router";
import axiosClient from "../api/axiosClient";
import {
  registerRequest,
  loginRequest,
  currentUserRequest,
  logoutRequest
} from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const navigate = useNavigate();

  const clearSession = useCallback(() => {
    setUser(null);
    setStatus("guest");
  }, []);

  const restoreSession = useCallback(async () => {
    try {
      const response = await currentUserRequest();
      const currentUser =
        response.data?.data?.user ??
        response.data?.user ??
        response.data?.data ??
        null;

      setUser(currentUser);
      setStatus(currentUser ? "authenticated" : "guest");
      return currentUser;
    } catch {
      clearSession();
      return null;
    }
  }, [clearSession]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  useEffect(() => {
    const interceptorId = axiosClient.interceptors.response.use(
      (response) => response,
      (error) => {
        const url = error.config?.url || "";
        const isAuthRequest = [
          "/auth/login",
          "/auth/register",
          "/auth/me",
          "/auth/logout"
        ].some((path) => url.includes(path));

        if (error.response?.status === 401 && !isAuthRequest) {
          clearSession();
          navigate("/login", { replace: true });
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosClient.interceptors.response.eject(interceptorId);
    };
  }, [clearSession, navigate]);

  const register = useCallback(async (payload) => {
    return registerRequest(payload);
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await loginRequest(credentials);
    const loggedInUser =
      response.data?.data?.user ??
      response.data?.user ??
      response.data?.data ??
      null;

    setUser(loggedInUser);
    setStatus("authenticated");
    return loggedInUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      clearSession();
      navigate("/login", { replace: true });
    }
  }, [clearSession, navigate]);

  const value = useMemo(
    () => ({
      user,
      status,
      register,
      login,
      logout,
      restoreSession
    }),
    [user, status, register, login, logout, restoreSession]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
