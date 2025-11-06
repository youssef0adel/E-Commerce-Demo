import React, { createContext, useContext, useEffect, useState } from 'react';
import { readJSON, writeJSON } from '../utils/localStorageHelpers';

const KEY_USERS = 'wc_users';
const KEY_CURRENT = 'wc_currentUser';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const saved = readJSON(KEY_CURRENT);
    if (saved) setCurrentUser(saved);
  }, []);

  useEffect(() => {
    if (currentUser) writeJSON(KEY_CURRENT, currentUser);
    else localStorage.removeItem(KEY_CURRENT);
  }, [currentUser]);

  function signup({ name, email, password }) {
    const users = readJSON(KEY_USERS) || [];
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already exists' };
    }
    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    writeJSON(KEY_USERS, users);
    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    return { success: true };
  }

  function login({ email, password }) {
    const users = readJSON(KEY_USERS) || [];
    const u = users.find(x => x.email === email && x.password === password);
    if (!u) return { success: false, message: 'Invalid credentials' };
    setCurrentUser({ id: u.id, name: u.name, email: u.email });
    return { success: true };
  }

  function logout() {
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
