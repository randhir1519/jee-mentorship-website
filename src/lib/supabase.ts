
import { createClient } from '@supabase/supabase-js';

// Configuration provided by the user
export const supabaseUrl = 'https://sgnrxelydtsbduivznaq.supabase.co';
export const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNnbnJ4ZWx5ZHRzYmR1aXZ6bmFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MjcxNjcsImV4cCI6MjA4ODAwMzE2N30.x7NOEHXDD1xNhXWQlbu7GRhKNJJiieG6oU1SjBNpYuY';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});
