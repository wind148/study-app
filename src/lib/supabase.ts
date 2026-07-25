import { createClient, type SupabaseClient, type PostgrestQueryBuilder, type PostgrestSingleResponse } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabaseClient: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http')) {
  try {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('Failed to initialize Supabase client:', error);
    supabaseClient = null;
  }
} else {
  console.warn('Supabase credentials not configured. Using local storage only.');
}

const createMockQueryBuilder = (): any => ({
  insert: async () => ({ data: [], error: null }),
  update: async () => ({ data: [], error: null }),
  delete: async () => ({ data: [], error: null }),
  select: async () => ({ data: [], error: null }),
  eq: () => createMockQueryBuilder(),
});

const createMockStorage = () => ({
  from: () => ({
    upload: async () => ({ data: null, error: null }),
    getPublicUrl: () => ({ data: { publicUrl: '' }, error: null }),
  }),
});

const createMockSupabase = (): SupabaseClient => ({
  from: () => createMockQueryBuilder(),
  storage: createMockStorage(),
  auth: {
    signUp: async () => ({ data: null, error: null }),
    signInWithPassword: async () => ({ data: null, error: null }),
    signOut: async () => ({ error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
  },
  channel: () => ({
    on: () => ({ subscribe: () => {} }),
    subscribe: () => ({ unsubscribe: () => {} }),
  }),
  rpc: async () => ({ data: null, error: null }),
  schema: () => createMockSupabase(),
  disconnect: () => {},
}) as unknown as SupabaseClient;

export const supabase = supabaseClient || createMockSupabase();
