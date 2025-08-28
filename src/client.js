import { meta } from '@eslint/js';
import { createClient } from '@supabase/supabase-js';

const URL = meta.env.VITE_SUPABASE_URL;
const ANON_KEY = meta.env.VITE_SUPABASE_ANON_KEY;


export const supabase = createClient(URL, ANON_KEY);

