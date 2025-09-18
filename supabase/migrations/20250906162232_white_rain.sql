/*
  # Fix consultation requests table and policies

  1. Security Changes
    - Drop existing policies that may be blocking inserts
    - Create new policy allowing anonymous users to insert consultation requests
    - Maintain read access for authenticated users
    - Ensure proper RLS configuration

  2. Table Structure
    - Verify table exists with correct columns
    - Ensure proper constraints and defaults
*/

-- Drop existing policies to start fresh
DROP POLICY IF EXISTS "Enable insert for anonymous users" ON consultation_requests;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON consultation_requests;

-- Ensure RLS is enabled
ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anonymous users to insert consultation requests
CREATE POLICY "Allow anonymous consultation submissions"
  ON consultation_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create policy to allow authenticated users to read all consultation requests
CREATE POLICY "Allow authenticated users to read consultations"
  ON consultation_requests
  FOR SELECT
  TO authenticated
  USING (true);

-- Verify table structure (create if doesn't exist)
CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  selected_service text NOT NULL,
  company_name text NOT NULL,
  problem_to_solve text NOT NULL,
  additional_info text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Ensure the update trigger exists
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create or replace the trigger
DROP TRIGGER IF EXISTS update_consultation_requests_updated_at ON consultation_requests;
CREATE TRIGGER update_consultation_requests_updated_at
  BEFORE UPDATE ON consultation_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();