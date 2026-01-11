import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nynilfgxkthzhinzteby.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im55bmlsZmd4a3Roemhpbnp0ZWJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMjk4MjEsImV4cCI6MjA4MzcwNTgyMX0.yDhMKi6XIOoxI4I_z8bpvChQSUyWVFfEw2GN5ghf5vI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);