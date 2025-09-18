/*
  # Disable RLS for consultation requests table

  1. Changes
    - Disable Row Level Security on consultation_requests table
    - This allows anonymous users to submit consultation forms
    - Remove all existing policies since RLS will be disabled

  2. Security
    - Table will accept public submissions (intended behavior)
    - No authentication required for form submissions
*/

-- Drop all existing policies
DROP POLICY IF EXISTS "Allow anonymous consultation submissions" ON consultation_requests;
DROP POLICY IF EXISTS "Users can read own data" ON consultation_requests;
DROP POLICY IF EXISTS "Allow authenticated users to read consultations" ON consultation_requests;

-- Disable Row Level Security completely for this table
ALTER TABLE consultation_requests DISABLE ROW LEVEL SECURITY;