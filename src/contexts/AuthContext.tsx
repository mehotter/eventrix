import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => false,
  signup: () => false,
  logout: () => {},
  updateProfile: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('district_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string, _password: string): boolean => {
    const users = JSON.parse(localStorage.getItem('district_users') || '[]');
    const found = users.find((u: any) => u.email === email);
    if (found) {
      setUser(found);
      localStorage.setItem('district_user', JSON.stringify(found));
      return true;
    }
    // Demo: auto-login if no users exist
    const demoUser: User = { id: '1', name: email.split('@')[0], email };
    setUser(demoUser);
    localStorage.setItem('district_user', JSON.stringify(demoUser));
    return true;
  };

  const signup = (name: string, email: string, _password: string): boolean => {
    const newUser: User = { id: Date.now().toString(), name, email };
    const users = JSON.parse(localStorage.getItem('district_users') || '[]');
    users.push(newUser);
    localStorage.setItem('district_users', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('district_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('district_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('district_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
