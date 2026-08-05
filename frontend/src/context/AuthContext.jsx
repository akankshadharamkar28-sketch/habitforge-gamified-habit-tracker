import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  // Fetch Logged In User
  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(data.user);
    } catch (error) {
      console.log(error);

      localStorage.removeItem("token");

      setToken("");

      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
    }
  }, [token]);
const login = async (email, password) => {
  try {
    setLoading(true);

    const { data } = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", data.token);

    setToken(data.token);

    setUser(data.user);

    toast.success("Login Successful");

    return true;
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Login Failed"
    );

    return false;
  } finally {
    setLoading(false);
  }
};
const register = async (name, email, password) => {
  try {
    setLoading(true);

    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    localStorage.setItem("token", data.token);

    setToken(data.token);

    setUser(data.user);

    toast.success("Registration Successful");

    return true;
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Registration Failed"
    );

    return false;
  } finally {
    setLoading(false);
  }
};
const logout = () => {
  localStorage.removeItem("token");

  setToken("");

  setUser(null);

  toast.success("Logged Out");
};
  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        setToken,
        loading,
        login,
        register,
         logout,

      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);