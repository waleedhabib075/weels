// Supabase configuration
export const SUPABASE_URL = "https://jrdentbdidetzaciowvd.supabase.co"
export const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpyZGVudGJkaWRldHphY2lvd3ZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc5MzEyMTcsImV4cCI6MjA2MzUwNzIxN30.5mHZ8gbcf2PFTzl9Co8zXNyzZ53ymLOt3MzlUqYXbHs"

// Create a helper function to get the Supabase client
import { createClient } from "@supabase/supabase-js"

export const getSupabaseClient = () => {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
}
