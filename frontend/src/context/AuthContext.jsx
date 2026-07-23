import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('digiration_user');
    return saved ? JSON.parse(saved) : {
      _id: 'usr_demo_101',
      name: 'Anjali Menon',
      email: 'anjali.m@digiration.gov.in',
      phone: '9876543210',
      role: 'user', // 'user', 'shop_owner', 'cso_officer', 'admin'
      rationCardNo: 'KL-PDS-2026-9482',
      aadhaarNumber: 'XXXX-XXXX-8821',
      district: 'Ernakulam',
      taluk: 'Kochi'
    };
  });

  const [token, setToken] = useState(() => localStorage.getItem('digiration_token') || 'demo_jwt_token_2026');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('digiration_theme') === 'dark');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('digiration_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('digiration_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('digiration_user', JSON.stringify(userData));
    localStorage.setItem('digiration_token', jwtToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('digiration_user');
    localStorage.removeItem('digiration_token');
  };

  const switchRole = (newRole) => {
    const updatedUser = { ...user, role: newRole };
    setUser(updatedUser);
    localStorage.setItem('digiration_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      logout,
      switchRole,
      darkMode,
      toggleDarkMode
    }}>
      {children}
    </AuthContext.Provider>
  );
};
