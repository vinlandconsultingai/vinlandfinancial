/*
  # Fix RLS policy for consultation requests

  1. Security Updates
    - Update RLS policy to allow anonymous users to insert consultation requests
    - Ensure proper permissions for form submissions
*/

-- Drop the existing policy if it exists
DROP POLICY IF EXISTS "Anyone can submit consultation requests" ON consultation_requests;

-- Create a new policy that allows anonymous users to insert
CREATE POLICY "Allow anonymous consultation submissions"
  ON consultation_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Keep the existing read policy for authenticated users
-- (This should already exist from the previous migration)