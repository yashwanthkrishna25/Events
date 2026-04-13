import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null); // null | 'student' | 'admin'
  const [user, setUser] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem('edu_role');
    const savedUser = localStorage.getItem('edu_user');
    if (savedRole && savedUser) {
      setRole(savedRole);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (newRole, userData) => {
    setRole(newRole);
    setUser(userData);
    localStorage.setItem('edu_role', newRole);
    localStorage.setItem('edu_user', JSON.stringify(userData));
  };

  const logout = () => {
    setRole(null);
    setUser(null);
    localStorage.removeItem('edu_role');
    localStorage.removeItem('edu_user');
  };

  return (
    <AuthContext.Provider value={{ role, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
