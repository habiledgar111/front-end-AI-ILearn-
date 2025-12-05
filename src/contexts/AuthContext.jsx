import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

// Demo users for MVP
const DEMO_USERS = [
  { id: 1, email: "admin@lms.com", password: "admin123", name: "Admin User", role: "admin", avatar: "" },
  { id: 2, email: "mentor@lms.com", password: "mentor123", name: "John Mentor", role: "mentor", avatar: "" },
  { id: 3, email: "student@lms.com", password: "student123", name: "Sarah Student", role: "student", avatar: "" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem("lms_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const foundUser = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const userData = { ...foundUser };
      delete userData.password;
      setUser(userData);
      localStorage.setItem("lms_user", JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return { success: false, error: "Email atau password salah" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("lms_user");
  };

  const updatePassword = (oldPassword, newPassword) => {
    // In a real app, this would call an API
    return { success: true, message: "Password berhasil diubah" };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, updatePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
