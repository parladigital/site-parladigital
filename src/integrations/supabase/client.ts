import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ewlerkqucaxozzhoftof.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3bGVya3F1Y2F4b3p6aG9mdG9mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTIwMTUsImV4cCI6MjA3ODk4ODAxNX0.LchjmOMu25W8q2mgNXedFk0RiOY1Z_h4wNxTifmCi2I';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
