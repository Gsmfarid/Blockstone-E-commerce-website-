
import { createClient } from '@supabase/supabase-js';

// Note: Replace these with your actual Supabase Project URL and Anon Key
// In a real Vercel environment, these come from process.env
const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project-url.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
