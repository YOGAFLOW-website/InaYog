import { createContext, useContext, useState, ReactNode } from 'react';
import { GoogleUser } from '../lib/googleAuth';

export interface UserProfile {
  name: string;
  email: string;
  city: string;
  plan: '3-month' | 'monthly';
  currentWeek: number;
  sessionsDone: number;
  picture?: string;
  age?: string;
  heightCm?: string;
  weightKg?: string;
  experience?: string;
  focusArea?: string;
  sittingHours?: string;
  preferredTime?: string;
  injuryNote?: string;
  authProvider?: 'email' | 'google';
}

export interface SignupPayload {
  name: string;
  email: string;
  city: string;
  plan: '3-month' | 'monthly';
  picture?: string;
  age?: string;
  heightCm?: string;
  weightKg?: string;
  experience?: string;
  focusArea?: string;
  sittingHours?: string;
  preferredTime?: string;
  injuryNote?: string;
  authProvider?: 'email' | 'google';
}

interface AuthContextValue {
  user: UserProfile | null;
  login: (email: string, name?: string) => void;
  loginWithGoogleUser: (googleUser: GoogleUser) => void;
  signup: (payload: SignupPayload) => void;
  logout: () => void;
}

const STORAGE_KEY = 'inayog_demo_user';

const defaultUser = (): UserProfile | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
};

const AuthContext = createContext<AuthContextValue | null>(null);

function persist(next: UserProfile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(defaultUser);

  const login = (email: string, name?: string) => {
    const derivedName =
      name?.trim() ||
      email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const next: UserProfile = {
      name: derivedName || 'Member',
      email,
      city: 'Gurgaon',
      plan: '3-month',
      currentWeek: 3,
      sessionsDone: 17,
      authProvider: 'email',
    };
    setUser(next);
    persist(next);
  };

  const loginWithGoogleUser = (googleUser: GoogleUser) => {
    const next: UserProfile = {
      name: googleUser.name,
      email: googleUser.email,
      picture: googleUser.picture,
      city: 'Gurgaon',
      plan: '3-month',
      currentWeek: 1,
      sessionsDone: 0,
      authProvider: 'google',
    };
    setUser(next);
    persist(next);
  };

  const signup = (payload: SignupPayload) => {
    const next: UserProfile = {
      name: payload.name.trim() || 'Member',
      email: payload.email.trim(),
      city: payload.city || 'Gurgaon',
      plan: payload.plan,
      picture: payload.picture,
      currentWeek: 1,
      sessionsDone: 0,
      age: payload.age,
      heightCm: payload.heightCm,
      weightKg: payload.weightKg,
      experience: payload.experience,
      focusArea: payload.focusArea,
      sittingHours: payload.sittingHours,
      preferredTime: payload.preferredTime,
      injuryNote: payload.injuryNote,
      authProvider: payload.authProvider ?? 'email',
    };
    setUser(next);
    persist(next);
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogleUser, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
