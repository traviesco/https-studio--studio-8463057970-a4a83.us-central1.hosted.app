import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type CalculationType = 'simple' | 'compound' | 'comparison';

export interface Calculation {
  id: string;
  user_id?: string;
  calculation_type: CalculationType;
  principal: number;
  rate: number;
  time: number;
  frequency?: string;
  currency: string;
  result: any;
  created_at: string;
}
