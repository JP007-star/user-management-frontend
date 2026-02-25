import { createContext, useContext, useState } from "react";

interface AuthState {
  isAuthenticated: boolean;
  role?: string;
}

const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: any) {

  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false
  });

  const login = (role: string) => {
    setAuth({ isAuthenticated: true, role });
  };

  const logout = () => {
    setAuth({ isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);