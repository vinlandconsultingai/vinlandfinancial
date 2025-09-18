/*
  # Fix RLS policies for consultation requests

  1. Security Changes
    - Drop existing policies that may be conflicting
    - Create new policy to explicitly allow anonymous users to insert consultation requests
    - Ensure authenticated users can still read their data

  This fixes the "new row violates row-level security policy" error by properly
  configuring RLS to allow anonymous form submissions.
*/

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Allow anonymous consultation submissions" ON consultation_requests;
DROP POLICY IF EXISTS "Authenticated users can read consultation requests" ON consultation_requests;

-- Create new policy that explicitly allows anonymous inserts
CREATE POLICY "Enable insert for anonymous users" ON consultation_requests
  FOR INSERT 
  TO anon 
  WITH CHECK (true);

-- Create policy for authenticated users to read consultation requests
CREATE POLICY "Enable read for authenticated users" ON consultation_requests
  FOR SELECT 
  TO authenticated 
  USING (true);

-- Ensure RLS is enabled
ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;