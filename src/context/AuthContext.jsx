import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('mediflow_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email, password) => {
    // Mock auth — replace with real API call when backend is ready
    if (email && password) {
      const userData = { email, name: email.split('@')[0], role: 'Admin' };
      localStorage.setItem('mediflow_token', 'mock_token_12345');
      localStorage.setItem('mediflow_user', JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false;
  };

  const register = (name, email, password) => {
    if (name && email && password) {
      const userData = { email, name, role: 'Admin' };
      localStorage.setItem('mediflow_token', 'mock_token_12345');
      localStorage.setItem('mediflow_user', JSON.stringify(userData));
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('mediflow_token');
    localStorage.removeItem('mediflow_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
