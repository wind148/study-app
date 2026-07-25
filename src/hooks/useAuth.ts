import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

const isSupabaseConfigured = () => {
  return import.meta.env.VITE_SUPABASE_URL && 
         import.meta.env.VITE_SUPABASE_ANON_KEY && 
         import.meta.env.VITE_SUPABASE_URL.startsWith('http');
};

const createMockUser = (): User => ({
  id: 'local-user',
  email: 'local@example.com',
  phone: null,
  app_metadata: {},
  user_metadata: {},
  aud: 'authenticated',
  role: 'authenticated',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  identities: [],
});

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(createMockUser());
    setLoading(false);
  }, []);

  const logout = async () => {
    setUser(null);
  };

  const isCloudEnabled = isSupabaseConfigured();

  return { user, loading, logout, isCloudEnabled };
};
