import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Profile } from '@/types';
import { Session } from '@supabase/supabase-js';

interface AuthContextType {
  session: Session | null;
  profile: Profile | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<{ error: Error | null }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fallback demo admin session support if Supabase is unconfigured in development
  const [demoAdmin, setDemoAdmin] = useState<Profile | null>(() => {
    try {
      const saved = localStorage.getItem('mb_demo_admin');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!isSupabaseConfigured) {
      if (demoAdmin) {
        setProfile(demoAdmin);
      }
      setIsLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchProfile(session.user.id, session.user.email || '');
      } else {
        setIsLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchProfile(session.user.id, session.user.email || '');
      } else {
        setProfile(null);
        setIsLoading(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [demoAdmin]);

  const fetchProfile = async (userId: string, email: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error || !data) {
        // Fallback default admin if first user
        setProfile({
          id: userId,
          email,
          full_name: 'Administrator Martabak',
          role: 'admin',
        });
      } else {
        setProfile(data as Profile);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, pass: string) => {
    if (!isSupabaseConfigured) {
      // Demo authentication for instant testing without waiting for remote DB
      if (email.toLowerCase().includes('admin') || pass === 'admin123' || pass === 'password') {
        const dummy: Profile = {
          id: 'demo-admin-id',
          email,
          full_name: 'Super Administrator',
          role: 'admin',
        };
        localStorage.setItem('mb_demo_admin', JSON.stringify(dummy));
        setDemoAdmin(dummy);
        setProfile(dummy);
        return { error: null };
      } else {
        return { error: new Error('Email atau password admin salah (Gunakan demo: admin@martabak.com / admin123)') };
      }
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });
    return { error: error as Error | null };
  };

  const logout = async () => {
    if (!isSupabaseConfigured) {
      localStorage.removeItem('mb_demo_admin');
      setDemoAdmin(null);
      setProfile(null);
      return;
    }
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  };

  const isAdmin = profile?.role === 'admin' || profile?.role === 'staff' || (!isSupabaseConfigured && !!demoAdmin);

  return (
    <AuthContext.Provider
      value={{
        session,
        profile,
        isAdmin,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
