import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredBarber: string;
  joinedDate: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    name: string,
    email: string,
    phone: string,
    password: string,
  ) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_ACCOUNTS = [{ email: "john@example.com", password: "password123" }];

const MOCK_USER: User = {
  id: "usr_001",
  name: "John Silva",
  email: "john@example.com",
  phone: "+94 77 123 4567",
  preferredBarber: "Rohan Silva",
  joinedDate: "January 2024",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    const match = MOCK_ACCOUNTS.find(
      (a) => a.email === email && a.password === password,
    );
    if (match) {
      setUser(MOCK_USER);
      return true;
    }
    return false;
  };

  const register = async (
    name: string,
    email: string,
    phone: string,
    _password: string,
  ): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    setUser({
      id: "usr_new",
      name,
      email,
      phone,
      preferredBarber: "",
      joinedDate: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
    });
    return true;
  };

  const logout = () => setUser(null);

  const updateProfile = (data: Partial<User>) => {
    if (user) setUser({ ...user, ...data });
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
