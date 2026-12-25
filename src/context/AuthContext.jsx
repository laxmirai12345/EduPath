import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'edupath-user';

const defaultStudent = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  education: 'Undergraduate',
  career: 'Software Development',
  institution: 'Greenfield University',
};

function getStoredUser() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Unable to read the saved EduPath profile.', error);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    login(email) {
      const saved = getStoredUser();
      const next = saved?.email === email ? saved : { ...defaultStudent, email, name: email.split('@')[0].replace(/[._-]/g, ' ') };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setUser(next);
    },
    register(profile) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setUser(profile);
    },
    updateProfile(profile) {
      const next = { ...user, ...profile };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setUser(next);
    },
    logout() {
      localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
