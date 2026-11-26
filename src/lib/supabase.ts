import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo-martabak-brownies.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_anon_placeholder_key_demo';

export const isSupabaseConfigured = 
  supabaseUrl !== 'https://demo-martabak-brownies.supabase.co' && 
  supabaseAnonKey !== 'sb_anon_placeholder_key_demo' &&
  !supabaseUrl.includes('your-project');

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});
